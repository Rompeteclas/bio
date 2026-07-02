// Script para agregar interactividad profesional a la tarjeta digital

document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".card-container");

    // Función para crear estrellas fugaces animadas de fondo cada cierto tiempo
    function createShootingStar() {
        const star = document.createElement("div");
        star.classList.add("dynamic-star");
        
        // Posición inicial aleatoria dentro de la zona superior/centro del contenedor
        const startX = Math.random() * (container.clientWidth - 100);
        const startY = Math.random() * (container.clientHeight * 0.4);
        const starLength = Math.random() * 80 + 60; // Largo de la estela
        
        star.style.left = `${startX}px`;
        star.style.top = `${startY}px`;
        star.style.width = `${starLength}px`;
        
        container.appendChild(star);

        // Animación usando Web Animations API para excelente rendimiento móvil
        const animation = star.animate([
            { opacity: 0, transform: `translate(0, 0) rotate(-25deg)` },
            { opacity: 1, offset: 0.2 },
            { opacity: 1, offset: 0.6 },
            { opacity: 0, transform: `translate(-100px, 46px) rotate(-25deg)` }
        ], {
            duration: 1500,
            easing: "linear"
        });

        // Eliminar del DOM una vez termine el efecto
        animation.onfinish = () => {
            star.remove();
        };
    }

    // Ejecutar una estrella fugaz animada cada 6 segundos de manera aleatoria
    setInterval(() => {
        if (document.visibilityState === "visible") {
            createShootingStar();
        }
    }, 6000);

    // Efecto de feedback háptico simulado visualmente al hacer click en los iconos sociales
    const socialIcons = document.querySelectorAll(".social-icon");
    socialIcons.forEach(icon => {
        icon.addEventListener("touchstart", () => {
            icon.style.transform = "scale(0.9)";
        });
        icon.addEventListener("touchend", () => {
            icon.style.transform = "scale(1)";
        });
    });
});