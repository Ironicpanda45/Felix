const imagePaths = [
    'img/cambio/1.png',
    'img/cambio/2.png',
    'img/cambio/3.png',
    'img/cambio/4.png',
    'img/cambio/5.png',
    'img/cambio/6.png',
    'img/cambio/7.png',
    'img/cambio/8.png',
    'img/cambio/9.png',
    'img/cambio/10.png',
    'img/cambio/11.png',
    'img/cambio/12.png',
    'img/cambio/13.png',
    'img/cambio/14.png',
    'img/cambio/15.png',
    'img/cambio/16.png',
    'img/cambio/17.png',
    'img/cambio/18.png',
    'img/cambio/19.png',
    'img/cambio/20.png',
    'img/cambio/21.png',
    'img/cambio/22.png',
    'img/cambio/23.png',
    'img/cambio/24.png',
    'img/cambio/25.png',
    'img/cambio/26.png',
    'img/cambio/27.png',
    'img/cambio/28.png',
    'img/cambio/29.png',
    'img/cambio/30.png',
    'img/cambio/31.png',
    'img/cambio/32.png',
    
];
const track = document.getElementById('mosaicTrack');

const populateTrack = (paths) => {
    paths.forEach(path => {
        const img = document.createElement('img');
        img.src = path;
        img.alt = 'Mosaico en movimiento';
        track.appendChild(img);
    });
};

populateTrack(imagePaths);
populateTrack(imagePaths);
populateTrack(imagePaths);


// Variables de movimiento y velocidad (sin cambios)
let x = 0,
    y = 0,
    dirX = 1,
    dirY = 1;

const speed = 2; 

// Elementos del DOM (usaremos querySelector para asegurarnos de que existen)
let dvd = document.querySelector(".inicio-imagen");
let bounds = document.querySelector(".inicio-fondo");

// Variables globales para dimensiones (se rellenarán en initializeDVD)
let dvdWidth, dvdHeight;
let boundsPaddingX, boundsPaddingY;

// Función de inicialización y centrado
function initializeDVD() {
    // 1. Obtener dimensiones y padding ACTUALES (esencial al redimensionar)
    dvdWidth = dvd.clientWidth;
    dvdHeight = dvd.clientHeight;

    const boundsStyle = window.getComputedStyle(bounds);
    boundsPaddingX = parseFloat(boundsStyle.paddingLeft);
    boundsPaddingY = parseFloat(boundsStyle.paddingTop);
    
    const boundsWidth = bounds.clientWidth;
    const boundsHeight = bounds.clientHeight;

    // 2. Calcular la posición central para x e y
    // Posición central = (Ancho del contenedor / 2) - (Ancho del DVD / 2)
    // También restamos el padding del contenedor para que la posición sea correcta
    
    // Centrado Horizontal (x)
    x = (boundsWidth / 2) - (dvdWidth / 2);
    
    // Centrado Vertical (y)
    y = (boundsHeight / 2) - (dvdHeight / 2);

    // 3. Aplicar las posiciones iniciales
    dvd.style.left = x + "px";
    dvd.style.top = y + "px";
    
    // 4. Asegurar que las direcciones apunten hacia adentro (si es necesario)
    // No siempre es necesario, pero ayuda si el inicio es exacto.
    dirX = 1;
    dirY = 1;
}

// ----------------------------------------------------------------------
// Función de animación (pequeño ajuste en la detección de límites)
// ----------------------------------------------------------------------

function animate() {
    const screenHeight = bounds.clientHeight;
    const screenWidth = bounds.clientWidth;
    
    // Límite Inferior o Límite Superior
    if (y + dvdHeight >= screenHeight - boundsPaddingY || y < boundsPaddingY) {
        dirY *= -1;
    }
    
    // Límite Derecho o Límite Izquierdo
    if (x + dvdWidth >= screenWidth - boundsPaddingX || x < boundsPaddingX) {
        dirX *= -1;
    }
    
    x += dirX * speed;
    y += dirY * speed;
    
    dvd.style.left = x + "px";
    dvd.style.top = y + "px";
    
    window.requestAnimationFrame(animate);
}

// ----------------------------------------------------------------------
// Ejecución y Manejo de Eventos
// ----------------------------------------------------------------------

// 1. Iniciar la posición central una vez que la página y la imagen carguen
window.addEventListener('load', initializeDVD);

// 2. Reajustar al centro si el tamaño de la ventana cambia (opcional: puedes solo llamar a initializeDVD)
window.addEventListener('resize', initializeDVD);

// 3. Iniciar el loop de animación
window.requestAnimationFrame(animate);

// NOTA: El código de 'Mosaico.js' y la función 'populateTrack' deben permanecer como están
// para manejar la carga de las imágenes del mosaico.

document.addEventListener('DOMContentLoaded', (event) => {
    // Busca el elemento de superposición
    const overlay = document.getElementById('fade-overlay');

    // Quita la clase 'visible' para activar la transición a opacity: 0
    if (overlay) {
        overlay.classList.add('hidden');
    }
    
    // NOTA: Si necesitas que el 'fade' solo ocurra después de que TODO (incluyendo imágenes)
    // haya cargado, usa 'window.addEventListener("load", ...)' en su lugar.
});