// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Obtener la casa a editar del localStorage
    const casaAEditar = JSON.parse(localStorage.getItem('casaAEditar'));
    
    if (!casaAEditar) {
        alert('No hay casa seleccionada para editar');
        window.location.href = "pantalla2catalogo.html";
        return;
    }

    console.log('Casa a editar:', casaAEditar); // Para debug

    // Llenar el formulario con los datos actuales
    document.getElementById('nombre').value = casaAEditar.nombre || '';
    document.getElementById('descripcion').value = casaAEditar.descripcion || '';
    document.getElementById('precio').value = casaAEditar.precio || '';
    document.getElementById('imagen').value = casaAEditar.imagen || '';
    document.getElementById('ubicacion').value = casaAEditar.ubicacion || '';

    // Mostrar vista previa si la imagen es una Data URL o existe
    if (casaAEditar.imagen && (casaAEditar.imagen.startsWith('data:image') || casaAEditar.imagen.startsWith('./'))) {
        document.getElementById('vistaPrevia').innerHTML = `<img src="${casaAEditar.imagen}" alt="Vista previa" style="max-width: 100%; max-height: 200px; border-radius: 10px;">`;
    }

    // Obtener elementos
    const formEditarCasa = document.getElementById('formEditarCasa');
    const mensajeExito = document.getElementById('mensajeExito');
    const inputImagen = document.getElementById('imagen');
    const inputArchivo = document.getElementById('archivo');
    const vistaPrevia = document.getElementById('vistaPrevia');
    
    // Mostrar vista previa cuando se selecciona un archivo
    inputArchivo.addEventListener('change', function(e) {
        const archivo = e.target.files[0];
        if (archivo) {
            const reader = new FileReader();
            reader.onload = function(e) {
                vistaPrevia.innerHTML = `<img src="${e.target.result}" alt="Vista previa" style="max-width: 100%; max-height: 200px; border-radius: 10px;">`;
            };
            reader.readAsDataURL(archivo);
        }
    });
    
    // Agregar evento de submit al formulario
    formEditarCasa.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores de los inputs
        const nombre = document.getElementById('nombre').value;
        const descripcion = document.getElementById('descripcion').value;
        const precio = document.getElementById('precio').value;
        const ubicacion = document.getElementById('ubicacion').value;
        const archivo = inputArchivo.files[0];
        const urlImagen = inputImagen.value;
        
        // Verificar que haya al menos una imagen
        let imagenFinal = urlImagen;
        
        // Si hay archivo, usar la vista previa
        if (archivo) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imagenFinal = e.target.result;
                actualizarCasa(casaAEditar.id, nombre, descripcion, precio, imagenFinal, ubicacion);
            };
            reader.readAsDataURL(archivo);
        } else {
            // Si no hay archivo, usar la URL o mantener la imagen actual
            if (!urlImagen && casaAEditar.imagen) {
                imagenFinal = casaAEditar.imagen; // Mantener imagen actual si no se cambia
            }
            actualizarCasa(casaAEditar.id, nombre, descripcion, precio, imagenFinal, ubicacion);
        }
    });
    
   // Función para actualizar la casa
function actualizarCasa(id, nombre, descripcion, precio, imagen, ubicacion) {
    let casasExistentes = JSON.parse(localStorage.getItem('todasLasCasas')) || [];
    
    console.log('Buscando casa con ID:', id);
    console.log('Casas existentes:', casasExistentes);
    
    // Encontrar y actualizar la casa
    const casaIndex = casasExistentes.findIndex(casa => casa.id === id);
    
    if (casaIndex !== -1) {
        casasExistentes[casaIndex] = {
            id: id,
            nombre: nombre,
            descripcion: descripcion,
            precio: precio,
            imagen: imagen,
            ubicacion: ubicacion
        };
        
        // GUARDAR en localStorage
        localStorage.setItem('todasLasCasas', JSON.stringify(casasExistentes));
        localStorage.removeItem('casaAEditar');
        
        console.log('Casa actualizada en localStorage:', casasExistentes[casaIndex]);
        
        mensajeExito.style.display = 'block';
        
        setTimeout(function() {
            // Forzar recarga completa de la página del catálogo
            window.location.href = "pantalla2catalogo.html";
        }, 1500);
    } else {
        alert('Error: No se encontró la casa para editar');
        console.error('Casa no encontrada con ID:', id);
    }
}
});