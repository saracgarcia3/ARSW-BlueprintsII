
var app = (function () {
  let author = null;   
  let current = null;  
  let isNew = false;   
  let cvs, ctx;

  const $ = window.jQuery;

  const getEl = (sel) => document.querySelector(sel);
  const clearCanvas = () => ctx.clearRect(0, 0, cvs.width, cvs.height);

  const drawBlueprint = (bp) => {
    clearCanvas();
    if (!bp || !bp.points || bp.points.length === 0) return;
    ctx.beginPath();
    ctx.moveTo(bp.points[0].x, bp.points[0].y);
    bp.points.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.stroke();
    bp.points.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const sumPoints = (bps) =>
    (bps || [])
      .map((b) => (b.points ? b.points.length : 0))
      .reduce((a, b) => a + b, 0);

  const setButtonsEnabled = ({ save, create, del }) => {
    $("#btn-save").prop("disabled", !save);
    $("#btn-new").prop("disabled", !create);
    $("#btn-del").prop("disabled", !del);
  };

  const toCanvasXY = (evt) => {
    const rect = cvs.getBoundingClientRect();
    const clientX = evt.clientX ?? (evt.touches && evt.touches[0]?.clientX);
    const clientY = evt.clientY ?? (evt.touches && evt.touches[0]?.clientY);
    return { x: Math.round(clientX - rect.left), y: Math.round(clientY - rect.top) };
  };

  const onPointerDown = (evt) => {
    if (!current) return;
    const pt = toCanvasXY(evt);
    current.points = [...(current.points || []), pt]; 
    drawBlueprint(current);
  };

  const wireCanvas = () => {
    cvs.addEventListener("pointerdown", onPointerDown);
  };

  const renderTable = (bps) => {
    const rows = (bps || [])
      .map(
        (bp) => `<tr>
          <td>${bp.name}</td>
          <td>${bp.points ? bp.points.length : 0}</td>
          <td><button class="btn btn-sm btn-success btn-open" data-name="${bp.name}">Open</button></td>
        </tr>`
      )
      .join("");
    $("#tbl-body").html(rows);
    $("#total-points").text(sumPoints(bps));

    $(".btn-open").off("click").on("click", function () {
      const name = $(this).data("name");
      openBlueprint(name);
    });
  };

  const refreshListAndScore = () => {
    if (!author) return Promise.resolve();
    return apiclient.getBlueprintsByAuthor(author)
      .then(renderTable)
      .catch((e) => console.error("Error listando blueprints:", e));
  };

  const openBlueprint = (name) => {
    return apiclient.getBlueprint(author, name)
      .then((bp) => {
        current = { author: bp.author, name: bp.name, points: bp.points || [] };
        isNew = false;
        drawBlueprint(current);
        setButtonsEnabled({ save: true, create: !!author, del: true });
      })
      .catch((e) => {
        console.error("Error abriendo blueprint:", e);
        alert("No se pudo abrir el blueprint.");
      });
  };

  const saveOrUpdate = () => {
    if (!current) return;
    const payload = {
      author: current.author,
      name: current.name,
      points: current.points || [],
    };

    const op = isNew
      ? apiclient.postBlueprint(payload) 
      : apiclient.putBlueprint(current.author, current.name, payload); 

    return op
      .then(() => refreshListAndScore())
      .then(() => {
        isNew = false;
        setButtonsEnabled({ save: true, create: !!author, del: true });
      })
      .catch((e) => {
        console.error("Error guardando:", e);
        alert("No se pudo guardar/actualizar.");
      });
  };

  const createNew = () => {
    if (!author) return;
    const name = prompt("Nombre del nuevo blueprint:");
    if (!name) return;

    current = { author, name, points: [] };
    isNew = true; 
    clearCanvas();
    setButtonsEnabled({ save: true, create: !!author, del: false });
  };

  const removeCurrent = () => {
    if (!current || isNew) return; 
    const ok = confirm(`¿Eliminar "${current.name}" de ${current.author}?`);
    if (!ok) return;

    return apiclient
      .deleteBlueprint(current.author, current.name)
      .then(() => { current = null; clearCanvas(); })
      .then(() => refreshListAndScore())
      .then(() => setButtonsEnabled({ save: false, create: !!author, del: false }))
      .catch((xhr) => {
  console.error("Error eliminando:", xhr);
  const code = xhr?.status;
  const txt  = xhr?.responseText || "";
  const req  = xhr?._requestUrl || "(sin URL)";
  alert(`No se pudo eliminar.\nURL: ${req}\nError ${code}\n${txt}`);
});
  };


  const searchByAuthor = () => {
    const a = $("#author-input").val()?.trim();
    if (!a) return;
    author = a;
    current = null;
    isNew = false;
    clearCanvas();
    setButtonsEnabled({ save: false, create: !!author, del: false });

    apiclient.getBlueprintsByAuthor(author)
      .then(renderTable)
      .catch((e) => {
        console.error("Error buscando autor:", e);
        alert("No se pudo obtener la lista del autor.");
      });
  };

  const wireButtons = () => {
    $("#btn-get").on("click", searchByAuthor);
    $("#btn-save").on("click", saveOrUpdate);
    $("#btn-new").on("click", createNew);
    $("#btn-del").on("click", removeCurrent);
    setButtonsEnabled({ save: false, create: false, del: false });
  };

  const init = () => {
    cvs = getEl("#blueprint-canvas");
    ctx = cvs.getContext("2d");
    wireCanvas();
    wireButtons();
  };

  return { init };
})();

$(document).ready(app.init);
