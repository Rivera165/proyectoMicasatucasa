// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', function() {
    // Obtener elementos
    const formAgregarCasa = document.getElementById('formAgregarCasa');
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
    formAgregarCasa.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevenir envío normal del formulario
        
        // Obtener valores de los inputs
        const nombre = document.getElementById('nombre').value;
        const descripcion = document.getElementById('descripcion').value;
        const precio = document.getElementById('precio').value;
        const ubicacion = document.getElementById('ubicacion').value;
        const archivo = inputArchivo.files[0];
        const urlImagen = inputImagen.value;
        
        // Verificar que haya al menos una imagen (archivo o URL)
        if (!archivo && !urlImagen) {
            alert('Por favor, sube una imagen o ingresa una URL de imagen');
            return;
        }
        
        // Determinar la ruta de la imagen
        let rutaImagen = urlImagen;
        
        // Si hay archivo, usar la vista previa (Data URL)
        if (archivo) {
            const reader = new FileReader();
            reader.onload = function(e) {
                // Guardar la casa con la imagen en base64
                guardarCasa(nombre, descripcion, precio, e.target.result, ubicacion);
            };
            reader.readAsDataURL(archivo);
        } else {
            // Si no hay archivo, usar la URL
            guardarCasa(nombre, descripcion, precio, rutaImagen, ubicacion);
        }
    });
    
    // Función para guardar la casa
    function guardarCasa(nombre, descripcion, precio, imagen, ubicacion) {
        // Crear objeto de nueva casa
        const nuevaCasa = {
            id: Date.now(), // ID único
            nombre: nombre,
            descripcion: descripcion,
            precio: precio,
            imagen: imagen,
            ubicacion: ubicacion
        };
        
        // Obtener casas existentes del localStorage
        let casasExistentes = JSON.parse(localStorage.getItem('todasLasCasas')) || [];
        
        // Agregar nueva casa al array
        casasExistentes.push(nuevaCasa);
        
        // Guardar en localStorage
        localStorage.setItem('todasLasCasas', JSON.stringify(casasExistentes));
        
        // Mostrar mensaje de éxito
        mensajeExito.style.display = 'block';
        
        // Limpiar formulario
        formAgregarCasa.reset();
        vistaPrevia.innerHTML = '';
        
        // Ocultar mensaje después de 3 segundos
        setTimeout(function() {
            mensajeExito.style.display = 'none';
        }, 3000);
        
        console.log('Casa agregada:', nuevaCasa);
        console.log('Total de casas:', casasExistentes.length);
    }
});