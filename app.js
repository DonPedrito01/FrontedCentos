const API_BASE_URL = "http://192.168.1.7:8080";
const tablaBody = document.getElementById("tablaArticulosBody");

function renderArticulos(articulos) {
  tablaBody.innerHTML = "";

  articulos.forEach((articulo) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${articulo.id}</td>
      <td>${articulo.nombre}</td>
      <td>${articulo.categoria}</td>
      <td>${articulo.precio}</td>
    `;
    tablaBody.appendChild(row);
  });
}

async function cargarArticulos() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/articulos`);
    if (!response.ok) throw new Error(`Error HTTP ${response.status}`);

    const data = await response.json();
    renderArticulos(data);
  } catch (error) {
    tablaBody.innerHTML = "<tr><td colspan=\"4\">No se pudo cargar la lista de articulos.</td></tr>";
    console.error(error);
  }
}

cargarArticulos();
