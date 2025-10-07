// Obtener casas del localStorage o usar las casas por defecto
let casas = JSON.parse(localStorage.getItem('todasLasCasas')) || [
  {
    id: 1,
    nombre: "Casa de 3 pisos",
    descripcion: "Amplia casa con jardín y terraza.",
    precio: "$250,000",
    imagen: "./casa3piso.jpg",
    ubicacion: "Ciudad A"
  },
  {
    id: 2,
    nombre: "Departamento moderno",
    descripcion: "Departamento céntrico con 2 recámaras.",
    precio: "$180,000",
    imagen: "./casamoderna.jpg",
    ubicacion: "Ciudad B"
  },
  {
    id: 3,
    nombre: "Casa minimalista",
    descripcion: "Diseño moderno, 3 habitaciones, piscina.",
    precio: "$300,000",
    imagen: "./casaminimalista.webp",
    ubicacion: "Ciudad C"
  },
  {
    id: 4,
    nombre: "Casa con vista a la playa",
    descripcion: "Diseño moderno, 3 habitaciones, piscina.",
    precio: "$300,000",
    imagen: "./casaconvistaplaya.webp",
    ubicacion: "Ciudad D"
  }
];

// Guardar las casas en localStorage si no existen
if (!localStorage.getItem('todasLasCasas')) {
  localStorage.setItem('todasLasCasas', JSON.stringify(casas));
}

// Referencia al contenedor
const contenedor = document.getElementById("catalogo");

// LIMPIAR el contenedor primero
contenedor.innerHTML = '';

// Generar los nodos de las casas
casas.forEach(casa => {
  const nodo = document.createElement("div");
  nodo.classList.add("nodo");
  nodo.innerHTML = `
    <div class="botones-superiores">
      <button class="btn-editar" data-id="${casa.id}">✏️</button>
      <button class="btn-eliminar" data-id="${casa.id}">🗑️</button>
    </div>
    <img src="${casa.imagen}" alt="${casa.nombre}">
    <h3>${casa.nombre}</h3>
  `;

  // Click en la IMAGEN - va al detalle
  nodo.querySelector('img').addEventListener("click", function() {
    localStorage.setItem("casaSeleccionada", JSON.stringify(casa));
    window.location.href = "Detallecasa.html";
  });

  // Click en el TÍTULO - va al detalle
  nodo.querySelector('h3').addEventListener("click", function() {
    localStorage.setItem("casaSeleccionada", JSON.stringify(casa));
    window.location.href = "Detallecasa.html";
  });

  // Click en el BOTÓN EDITAR - va a editar
  nodo.querySelector('.btn-editar').addEventListener("click", function(e) {
    e.preventDefault();
    e.stopPropagation();
    localStorage.setItem("casaAEditar", JSON.stringify(casa));
    window.location.href = "editar.html";
  });

  // Click en el BOTÓN ELIMINAR - elimina la casa
  nodo.querySelector('.btn-eliminar').addEventListener("click", function(e) {
    e.preventDefault();
    e.stopPropagation();
    
    // Confirmar antes de eliminar
    if (confirm(`¿Estás seguro de que quieres eliminar "${casa.nombre}"?`)) {
      eliminarCasa(casa.id);
    }
  });

  contenedor.appendChild(nodo);
});

// Función para eliminar una casa
function eliminarCasa(id) {
  let casasExistentes = JSON.parse(localStorage.getItem('todasLasCasas')) || [];
  
  // Filtrar la casa a eliminar
  const casasActualizadas = casasExistentes.filter(casa => casa.id !== id);
  
  // Guardar en localStorage
  localStorage.setItem('todasLasCasas', JSON.stringify(casasActualizadas));
  
  // Recargar el catálogo
  location.reload();
  
  console.log('Casa eliminada. ID:', id);
}

// Función para filtrar casas
function filtrarCasas(terminoBusqueda) {
    const todasLasCasas = JSON.parse(localStorage.getItem('todasLasCasas')) || casas;
    const contenedor = document.getElementById("catalogo");
    
    // Limpiar el contenedor
    contenedor.innerHTML = '';
    
    // Filtrar casas que coincidan con el término de búsqueda
    const casasFiltradas = todasLasCasas.filter(casa => 
        casa.nombre.toLowerCase().includes(terminoBusqueda.toLowerCase())
    );
    
    // Si no hay resultados, mostrar mensaje
    if (casasFiltradas.length === 0 && terminoBusqueda !== '') {
        contenedor.innerHTML = `
            <div class="sin-resultados">
                <p>No se encontraron casas con: "${terminoBusqueda}"</p>
            </div>
        `;
        return;
    }
    
    // Mostrar las casas filtradas (o todas si no hay búsqueda)
    const casasAMostrar = terminoBusqueda === '' ? todasLasCasas : casasFiltradas;
    
    casasAMostrar.forEach(casa => {
        const nodo = document.createElement("div");
        nodo.classList.add("nodo");
        nodo.innerHTML = `
            <div class="botones-superiores">
                <button class="btn-editar" data-id="${casa.id}">✏️</button>
                <button class="btn-eliminar" data-id="${casa.id}">🗑️</button>
            </div>
            <img src="${casa.imagen}" alt="${casa.nombre}">
            <h3>${casa.nombre}</h3>
        `;

        // Click en la IMAGEN - va al detalle
        nodo.querySelector('img').addEventListener("click", function() {
            localStorage.setItem("casaSeleccionada", JSON.stringify(casa));
            window.location.href = "Detallecasa.html";
        });

        // Click en el TÍTULO - va al detalle
        nodo.querySelector('h3').addEventListener("click", function() {
            localStorage.setItem("casaSeleccionada", JSON.stringify(casa));
            window.location.href = "Detallecasa.html";
        });

        // Click en el BOTÓN EDITAR - va a editar
        nodo.querySelector('.btn-editar').addEventListener("click", function(e) {
            e.preventDefault();
            e.stopPropagation();
            localStorage.setItem("casaAEditar", JSON.stringify(casa));
            window.location.href = "editar.html";
        });

        // Click en el BOTÓN ELIMINAR - elimina la casa
        nodo.querySelector('.btn-eliminar').addEventListener("click", function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            if (confirm(`¿Estás seguro de que quieres eliminar "${casa.nombre}"?`)) {
                eliminarCasa(casa.id);
            }
        });

        contenedor.appendChild(nodo);
    });
}

// Event listener para la barra de búsqueda
document.addEventListener('DOMContentLoaded', function() {
    const inputBusqueda = document.getElementById('inputBusqueda');
    
    if (inputBusqueda) {
        // Buscar mientras se escribe
        inputBusqueda.addEventListener('input', function(e) {
            filtrarCasas(e.target.value);
        });
        
        // También buscar al presionar Enter (por si acaso)
        inputBusqueda.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                filtrarCasas(e.target.value);
            }
        });
    }
});

// CSS para cuando no hay resultados (agrega esto también al CSS)
const style = document.createElement('style');
style.textContent = `
    .sin-resultados {
        text-align: center;
        padding: 40px;
        color: #666;
        font-size: 1.2em;
    }
    
    .sin-resultados p {
        margin: 0;
    }
`;
document.head.appendChild(style);