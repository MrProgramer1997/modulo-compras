export function renderSolicitudes(lista) {
  const tbody = document.getElementById("tbody-solicitudes");
  if (!tbody) return;

  tbody.innerHTML = "";

  lista.forEach((item) => {
    const tr = document.createElement("tr");

    const proveedorNombre = item.proveedores?.nombre || "-";

    tr.innerHTML = `
      <td>${item.codigo || "--"}</td>
      <td>${item.solicitante_nombre || ""}</td>
      <td>${item.solicitante_area || ""}</td>
      <td>${proveedorNombre}</td>
      <td><span class="estado-pill estado-${item.estado}">${item.estado}</span></td>
      <td>${new Date(item.created_at).toLocaleDateString()}</td>
      <td><a href="./detalle.html?id=${item.id}">Ver</a></td>
    `;

    tbody.appendChild(tr);
  });
}
