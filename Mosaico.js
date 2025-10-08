// ======================================================================
// 1. VARIABLES GLOBALES DE CONTROL
// ======================================================================

let x = 0,
    y = 0,
    dirX = 1,
    dirY = 1;

const speed = 2; 

// Elementos del DOM
let dvd = document.querySelector(".inicio-imagen");
let bounds = document.querySelector(".inicio-fondo");

// Variables de Control para la Animación y el Cooldown
let dvdWidth, dvdHeight;
let boundsPaddingX, boundsPaddingY;
let cooldownTimerId; 
// Ajustamos la duración del COOLDOWN para que se aplique tanto al inicio como al redimensionar.
const COOLDOWN_DURATION = 600; // 0.5 segundos en milisegundos

// NOTA: Se ha ELIMINADO la variable 'pallete' y 'prevColorChoiceIndex'


// ======================================================================
// 2. LÓGICA DEL MOSAICO DE FONDO
// ======================================================================

const imagePaths = [
    // Rutas de imágenes (verificadas para .png)
    'img/cambio/1.png', 'img/cambio/2.png', 'img/cambio/3.png', 'img/cambio/4.png', 
    'img/cambio/5.png', 'img/cambio/6.png', 'img/cambio/7.png', 'img/cambio/8.png', 
    'img/cambio/9.png', 'img/cambio/10.png', 'img/cambio/11.png', 'img/cambio/12.png', 
    'img/cambio/13.png', 'img/cambio/14.png', 'img/cambio/15.png', 'img/cambio/16.png', 
    'img/cambio/17.png', 'img/cambio/18.png', 'img/cambio/19.png', 'img/cambio/20.png', 
    'img/cambio/21.png', 'img/cambio/22.png', 'img/cambio/23.png', 'img/cambio/24.png', 
    'img/cambio/25.png', 'img/cambio/26.png', 'img/cambio/27.png', 'img/cambio/28.png', 
    'img/cambio/29.png', 'img/cambio/30.png', 'img/cambio/31.png', 'img/cambio/32.png', 
];

const track = document.getElementById('mosaicTrack');

const populateTrack = (paths) => {
    if (!track) return;
    paths.forEach(path => {
        const img = document.createElement('img');
        img.src = path;
        img.alt = 'Mosaico en movimiento';
        track.appendChild(img);
    });
};

// Repetimos el conjunto de imágenes 3 veces
populateTrack(imagePaths);
populateTrack(imagePaths);
populateTrack(imagePaths);


// ======================================================================
// 3. FUNCIONES DE REBOTE Y CENTRADO
// ======================================================================

// Función de animación (loop principal)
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
    
    window.animationFrameId = window.requestAnimationFrame(animate);
}

/**
 * Función de inicialización, centrado y reajuste con Cooldown.
 * Ahora aplica el cooldown siempre (al inicio y al redimensionar) para
 * pausar antes de iniciar la animación.
 */
function initializeDVD() { 
    if (!dvd || !bounds) return;

    // 1. Detener la animación si está corriendo
    if (window.animationFrameId) {
        window.cancelAnimationFrame(window.animationFrameId);
        window.animationFrameId = null;
    }

    // 2. Limpiar cualquier cooldown anterior para evitar múltiples timers
    if (cooldownTimerId) {
        clearTimeout(cooldownTimerId);
    }

    // 3. Obtener dimensiones y centrar
    dvdWidth = dvd.clientWidth;
    dvdHeight = dvd.clientHeight;

    if (dvdWidth === 0 || dvdHeight === 0) return; 

    const boundsStyle = window.getComputedStyle(bounds);
    boundsPaddingX = parseFloat(boundsStyle.paddingLeft);
    boundsPaddingY = parseFloat(boundsStyle.paddingTop);
    
    const boundsWidth = bounds.clientWidth;
    const boundsHeight = bounds.clientHeight;

    // Cálculo del centro
    x = (boundsWidth / 2) - (dvdWidth / 2);
    y = (boundsHeight / 2) - (dvdHeight / 2);

    dvd.style.left = x + "px";
    dvd.style.top = y + "px";
    
    // 4. Aplicar Cooldown: Esperar COOLDOWN_DURATION antes de reanudar/iniciar
    // Este setTimeout es el "timer" que pausa la animación al inicio y en el resize.
    cooldownTimerId = setTimeout(() => {
        window.animationFrameId = window.requestAnimationFrame(animate);
    }, COOLDOWN_DURATION);
}


// ======================================================================
// 4. MANEJO DE EVENTOS Y FADE-OUT INICIAL
// ======================================================================

function handleLoad() {
    // 1. Inicializa y centra el DVD.
    // La función initializeDVD ahora contiene el timer (cooldown) que retrasa
    // la llamada a requestAnimationFrame.
    initializeDVD(); 

    // 2. Controla el Fade-Out (la capa negra)
    const overlay = document.getElementById('fade-overlay');
    if (overlay) {
        // Mantenemos el retraso de 0.5s para el fade-out
        setTimeout(() => {
            overlay.classList.add('hidden');
        }, 500); 
    }
}

// ----------------------------------------------------------------------
// Listener Principal para asegurar la carga y el fade-out
// ----------------------------------------------------------------------

// a) Esperamos la carga de la imagen (más seguro para dimensiones)
// Se elimina la llamada a initializeDVD(false) en el código original.
dvd.addEventListener('load', handleLoad);

// b) Caso de imagen en caché o ya cargada
window.addEventListener('load', () => {
    if (dvd && dvd.complete) {
        // Llamada a handleLoad, que a su vez llama a initializeDVD() con el timer.
        handleLoad();
    }
});

// c) Reajustar al centro si el tamaño de la ventana cambia (activa el cooldown)
// La llamada a initializeDVD ya no necesita el argumento 'true'
// ya que la función siempre aplica el cooldown.
window.addEventListener('resize', initializeDVD);