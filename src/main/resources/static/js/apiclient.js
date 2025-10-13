var apiclient = (function () {
  let BASE_URL = "/blueprints";

  const jsonAjax = (url, method, data) =>
    $.ajax({
      url,
      type: method,
      data: data ? JSON.stringify(data) : null,
      contentType: "application/json",
      dataType: "json",
    });

  const setBaseUrl = (url) => { BASE_URL = url || "/blueprints"; };

  
  const getBlueprintsByAuthor = (author) => {
    if (!author) return $.Deferred().reject("author is required").promise();
    return $.get(`${BASE_URL}/${encodeURIComponent(author)}`);
  };

  const getBlueprint = (author, name) => {
    if (!author || !name)
      return $.Deferred().reject("author and name are required").promise();
    return $.get(`${BASE_URL}/${encodeURIComponent(author)}/${encodeURIComponent(name)}`);
  };

  const postBlueprint = (blueprint) => {
    if (!blueprint || !blueprint.author || !blueprint.name)
      return $.Deferred().reject("invalid blueprint payload").promise();
    return jsonAjax(`${BASE_URL}`, "POST", blueprint);
  };

  const putBlueprint = (author, name, blueprint) => {
    if (!author || !name || !blueprint)
      return $.Deferred().reject("invalid PUT payload").promise();
    return jsonAjax(`${BASE_URL}/${encodeURIComponent(author)}/${encodeURIComponent(name)}`, "PUT", blueprint);
  };

const deleteBlueprint = (author, name) => {
  if (!author || !name)
    return $.Deferred().reject("author and name are required").promise();

  const url = `${BASE_URL}/${encodeURIComponent(author)}/${encodeURIComponent(name)}`;
  return $.ajax({ url, type: "DELETE" })
    .catch((xhr) => {
      xhr._requestUrl = url;
      return $.Deferred().reject(xhr).promise();
    });
};

  return {
    setBaseUrl,
    getBlueprintsByAuthor,
    getBlueprint,
    postBlueprint,
    putBlueprint,
    deleteBlueprint,
  };
})();
