// animación al hacer scroll — se activa cuando los elementos entran en pantalla
const animados = document.querySelectorAll('.animado');

function mostrarScroll() {
    const scrollTop = document.documentElement.scrollTop;
    const alturaPantalla = window.innerHeight;

    animados.forEach(el => {
        const distanciaTop = el.offsetTop;
        if (distanciaTop - alturaPantalla + 100 < scrollTop) {
            el.classList.add('mostrar');
        }
    });
}

window.addEventListener('scroll', mostrarScroll);
mostrarScroll(); // Ejecuta al cargar
