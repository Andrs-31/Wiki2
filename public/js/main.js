// wiki/js/main.js

document.addEventListener('DOMContentLoaded', () => {
    const conten = document.getElementById('conten');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!conten) {
        console.error('No se encontró el contenedor #conten');
        return;
    }
    if (!navLinks.length) {
        console.warn('No se encontraron enlaces .nav-link en la página');
    }

    /**
     * Carga el contenido de una página HTML específica en la sección #conten.
     * @param {string} url - La ruta relativa al archivo HTML a cargar.
     */
    function loadPage(url) {
        console.log('Cargando:', url);
        // 1. Usar la API fetch para obtener el contenido del archivo
        fetch(url)
            .then(response => {
                // Verifica que la respuesta sea exitosa (código 200-299)
                if (!response.ok) {
                    // Lanza un error si la página no se encuentra (404) u otro problema
                    throw new Error(`Error al cargar la página: ${response.statusText}`);
                }
                // 2. Convierte el contenido de la respuesta a texto
                return response.text();
            })
            .then(htmlContent => {
                // 3. Inserta el HTML cargado dentro del contenedor
                conten.innerHTML = htmlContent;
            })
            .catch(error => {
                // Manejo de errores (por ejemplo, mostrar un mensaje de error)
                console.error('Hubo un problema con la operación fetch:', error);
                conten.innerHTML = `
                    <div style="color: red;">
                        <h2>Error de Carga</h2>
                        <p>No se pudo cargar la página solicitada. Revisa que estés sirviendo los archivos desde http://localhost y que la ruta exista.</p>
                    </div>
                `;
            });
    }

    // 📌 Escuchar los clics en los enlaces de navegación
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // 1. Prevenir la acción por defecto del enlace (que es navegar a la nueva URL)
            event.preventDefault();

            // 2. Obtener la ruta (href) del enlace
            const pageUrl = this.getAttribute('href');

            // 3. Llamar a la función para cargar la página dinámicamente
            loadPage(pageUrl);
        });
    });

    // [Opcional] Cargar un contenido por defecto al iniciar
    // loadPage('pages/pruebas_unitarias.html');
});         