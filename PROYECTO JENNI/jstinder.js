// Leer la casa seleccionada del localStorage
const casaSeleccionada = JSON.parse(localStorage.getItem("casaSeleccionada"));

// Array para todas las casas (se llenará desde el localStorage)
let todasLasCasas = [];
let casasMostradas = [];

// Función para cargar todas las casas desde el localStorage
function cargarTodasLasCasas() {
  const casasGuardadas = localStorage.getItem('todasLasCasas');
  if (casasGuardadas) {
    todasLasCasas = JSON.parse(casasGuardadas);
  } else {
    // Si no hay casas en localStorage, usar un array vacío
    todasLasCasas = [];
  }
}

// Función para obtener una casa aleatoria que no se haya mostrado
function obtenerCasaAleatoria() {
  // Si no hay casas disponibles
  if (todasLasCasas.length === 0) {
    return null;
  }
  
  // Si ya mostramos todas las casas, reiniciamos
  if (casasMostradas.length >= todasLasCasas.length) {
    casasMostradas = [];
  }
  
  // Filtrar casas que no se han mostrado
  const casasDisponibles = todasLasCasas.filter(casa => 
    !casasMostradas.includes(casa.id)
  );
  
  // Si no hay casas disponibles, reiniciar
  if (casasDisponibles.length === 0) {
    casasMostradas = [];
    return todasLasCasas[0];
  }
  
  // Obtener casa aleatoria
  const casaAleatoria = casasDisponibles[Math.floor(Math.random() * casasDisponibles.length)];
  casasMostradas.push(casaAleatoria.id);
  
  return casaAleatoria;
}

// Función para mostrar una casa en el Tinder
function mostrarCasa(casa) {
  if (!casa) {
    document.getElementById("casaNombre").textContent = "No hay casas disponibles";
    document.getElementById("casaDescripcion").textContent = "Agrega casas en el catálogo primero";
    return;
  }
  
  const casaImagen = document.getElementById("casaImagen");
  const casaNombre = document.getElementById("casaNombre");
  const casaDescripcion = document.getElementById("casaDescripcion");
  
  // Mostrar la información de la casa
  casaImagen.src = casa.imagen;
  casaImagen.alt = casa.nombre;
  casaNombre.textContent = casa.nombre;
  casaDescripcion.textContent = casa.descripcion;
  
  // Manejar error si la imagen no carga
  casaImagen.onerror = function() {
    console.log("Error cargando imagen:", casa.imagen);
    this.src = "https://via.placeholder.com/500x400/cccccc/969696?text=Imagen+No+Disponible";
  };
}

// Función para cambiar a la siguiente casa
function siguienteCasa() {
  const nuevaCasa = obtenerCasaAleatoria();
  mostrarCasa(nuevaCasa);
}

// Inicializar el Tinder
function inicializarTinder() {
  // Cargar todas las casas desde localStorage
  cargarTodasLasCasas();
  
  // Primero intentar usar la casa del localStorage (si viene del catálogo)
  if (casaSeleccionada) {
    // Si hay casa del catálogo, usarla y marcarla como mostrada
    mostrarCasa(casaSeleccionada);
    casasMostradas.push(casaSeleccionada.id);
    // Limpiar el localStorage para la próxima vez
    localStorage.removeItem("casaSeleccionada");
  } else {
    // Si no hay casa específica, empezar con una aleatoria
    siguienteCasa();
  }
  
  // Configurar botones
  const btnRechazar = document.getElementById("btnRechazar");
  const btnMeGusta = document.getElementById("btnMeGusta");
  const tinderCard = document.getElementById("tinderCard");
  
  // Función común para ambas acciones
  function manejarAccion() {
    tinderCard.style.transition = "all 0.5s ease";
    
    // Animación de salida
    setTimeout(() => {
      // Cambiar a la siguiente casa
      siguienteCasa();
      
      // Resetear la tarjeta
      setTimeout(() => {
        tinderCard.style.transform = "translateX(0) rotate(0)";
        tinderCard.style.backgroundColor = "#ffffff";
      }, 50);
    }, 500);
  }
  
  // Animación de rechazo (rojo)
  btnRechazar.addEventListener("click", () => {
    tinderCard.style.transform = "translateX(-100%) rotate(-20deg)";
    tinderCard.style.backgroundColor = "#ffebee";
    manejarAccion();
  });
  
  // Animación de me gusta (verde)
  btnMeGusta.addEventListener("click", () => {
    tinderCard.style.transform = "translateX(100%) rotate(20deg)";
    tinderCard.style.backgroundColor = "#e8f5e8";
    manejarAccion();
  });
}

// Iniciar todo cuando la página cargue
document.addEventListener('DOMContentLoaded', function() {
  inicializarTinder();
});