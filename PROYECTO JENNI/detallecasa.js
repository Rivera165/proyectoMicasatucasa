// Leer la casa seleccionada
const casa = JSON.parse(localStorage.getItem("casaSeleccionada"));

if (casa) {
  document.getElementById("nombreCasa").textContent = casa.nombre;
  document.getElementById("descripcionCasa").textContent = casa.descripcion;
  document.getElementById("precioCasa").textContent = casa.precio;
  document.getElementById("ubicacionCasa").textContent = casa.ubicacion;
  document.getElementById("imagenCasa").src = casa.imagen;
} else {
  // Si no hay info, redirigir al catálogo
  window.location.href = "catalogo.html";
}



