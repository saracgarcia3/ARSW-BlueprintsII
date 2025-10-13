# ​ 📚 LAB05- BluePrints Parte II

**📋​ Funcionalidades**

- Buscar por autor: lista planos y muestra Total de puntos.
- Open: abre un blueprint, lo dibuja y permite agregar puntos con clic/touch.
- Guardar / Actualizar: persiste los puntos actuales (PUT).
- Crear nuevo plano: limpia el canvas, pide nombre y el primer Guardar hace POST.
- Eliminar: borra el plano actual (DELETE) y refresca la lista.
- Repintado en vivo del canvas con cada clic.
- Cómputo de puntos con map/reduce, sin for/while.

**🖥️ Front-End (HTML5 + JS)**
- El usuario escribe un **autor** y pulsa **Get blueprints**.
- La app llama al backend y **pinta la tabla** con los planos del autor y el **Total de puntos** (calculado con `map` + `reduce`).
- Al presionar **Open**:
  - Se **dibuja** el plano en el `<canvas>` conectando los puntos existentes.
  - Cada **clic/touch** en el canvas **agrega un punto** al plano abierto y se **repinta** en vivo.
- **Guardar / Actualizar**:
  - Persiste los cambios del plano actual (PUT) y luego hace un GET para **refrescar** la tabla y el total.
- **Crear nuevo plano**:
  - Limpia el canvas, pide un **nombre** y marca el plano como nuevo; el primer **Guardar** hace un **POST** y luego refresca la lista.
- **Eliminar**:
  - Llama **DELETE** para borrar el plano, **limpia** el canvas y **refresca** la lista y el total.
- **Estados de botones**:
  - Se habilitan/deshabilitan según haya autor/plano abierto o si el plano es nuevo.

**⚙️ Back-End (Spring Boot)**
- Spring Boot **sirve el contenido estático** desde `src/main/resources/static` (el frontend).
- Expone un API REST para gestionar blueprints:
  - `GET    /blueprints/{author}`: lista los planos del autor.
  - `GET    /blueprints/{author}/{name}`: obtiene un plano específico.
  - `POST   /blueprints`: crea un plano `{author, name, points}`.
  - `PUT    /blueprints/{author}/{name}` : actualiza `points` del plano.
  - `DELETE /blueprints/{author}/{name}`: elimina el plano.

**🔄 Flujo de guardado/actualización**

1. Usuario hace clic en **Guardar / Actualizar**.
2. Front decide: `POST` si es plano nuevo, o `PUT` si ya existe.
3. Al resolver, encadena `GET /blueprints/{author}` para **refrescar** tabla y total.
4. Actualiza estados de botones y deja el canvas sincronizado.


**▶️​ Ejecución y pruebas**

1. Se ejecuta el proyecto con el siguiente comando Maven:
  
```java
mvn spring-boot:run
```
2. Para probar que funciona usamos las siguientes URL:

- http://localhost:8080/: La interfaz muestra una tabla con el **nombre** de cada plano y su **# de puntos**, junto al **Total de puntos** del autor. Al pulsar **Open**, el plano se dibuja en el **canvas**; puedes hacer clic/tap para **agregar puntos** y luego **Guardar / Actualizar** para persistirlos. **Crear nuevo plano** limpia el lienzo, pide un nombre y el primer guardado hace **POST**. Con **Eliminar**, se borra el plano actual (**DELETE**) y la lista se **refresca**.

<p align="center">
<img width="1281" height="612" alt="image" src="https://github.com/user-attachments/assets/744536a8-ed88-4c30-847c-b067900b4362" />
</p>

- Video de demostración: https://www.loom.com/share/f6c424fbc66945de80a9ddc8c84db8c2



  


