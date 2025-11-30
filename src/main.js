import { listarSolicitudes } from "./services/comprasService.js";
import { renderSolicitudes } from "./ui/uiSolicitudes.js";

async function cargarSolicitudes() {
  try {
    const solicitudes = await listarSolicitudes();
    renderSolicitudes(solicitudes);
  } catch (err) {
    alert("Error cargando solicitudes. Revisa la consola.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const btnNueva = document.getElementById("btn-nueva-solicitud");
  if (btnNueva) {
    btnNueva.addEventListener("click", () => {
      // En esta primera versión, podrías ir a otro HTML con el formulario
      window.location.href = "./solicitud.html";
    });
  }

  cargarSolicitudes();
});
