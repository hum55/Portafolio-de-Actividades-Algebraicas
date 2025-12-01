// ===== CONFIGURACIÓN DE EFECTOS =====

// Cursor luminoso siguiendo el mouse
const cursorLight = document.createElement("div");
cursorLight.style.position = "fixed";
cursorLight.style.width = "200px";
cursorLight.style.height = "200px";
cursorLight.style.borderRadius = "50%";
cursorLight.style.pointerEvents = "none";
cursorLight.style.zIndex = "10";
cursorLight.style.background =
    "radial-gradient(circle, rgba(0,255,255,0.25) 0%, transparent 70%)";
document.body.appendChild(cursorLight);

document.addEventListener("mousemove", (e) => {
    cursorLight.style.left = e.pageX - 100 + "px";
    cursorLight.style.top = e.pageY - 100 + "px";
});


// ===== SONIDOS =====
const sndHover = new Audio("assets/hover.mp3");
sndHover.volume = 0.4;
const sndClick = new Audio("assets/click.mp3");
sndClick.volume = 0.5;


// ===== EFECTOS A LAS TARJETAS =====
document.querySelectorAll(".activity-card").forEach(card => {

    // Sonido hover
    card.addEventListener("mouseenter", () => {
        sndHover.currentTime = 0;
        sndHover.play();
    });

    // Click animado
    card.addEventListener("click", (e) => {

        sndClick.play();

        // ONDA
        const wave = document.createElement("span");
        wave.classList.add("wave");
        wave.style.left = e.layerX + "px";
        wave.style.top = e.layerY + "px";
        card.appendChild(wave);

        setTimeout(() => wave.remove(), 600);

        // PARTICULAS
        for (let i = 0; i < 14; i++) {
            const particle = document.createElement("span");
            particle.classList.add("particle");

            const size = Math.random() * 12 + 6;
            particle.style.width = size + "px";
            particle.style.height = size + "px";

            particle.style.left = e.layerX + "px";
            particle.style.top = e.layerY + "px";

            const x = (Math.random() - 0.5) * 160;
            const y = (Math.random() - 0.5) * 160;

            particle.style.transform = `translate(${x}px, ${y}px)`;

            card.appendChild(particle);

            setTimeout(() => particle.remove(), 800);
        }
    });
});


// ===== PARTICULAS ETERNAS flotando =====
function createFloatingParticle() {
    const p = document.createElement("div");
    p.className = "floatingParticle";

    p.style.position = "fixed";
    p.style.width = "6px";
    p.style.height = "6px";
    p.style.borderRadius = "50%";
    p.style.opacity = 0.7;
    p.style.background = ["#00ffe7", "#ff00c8", "#8800ff", "#fff500"][Math.floor(Math.random() * 4)];

    p.style.left = Math.random() * window.innerWidth + "px";
    p.style.top = window.innerHeight + "px";

    document.body.appendChild(p);

    let speed = Math.random() * 2 + 0.5;

    function animate() {
        p.style.top = parseFloat(p.style.top) - speed + "px";
        if (parseFloat(p.style.top) < -20) p.remove();
        else requestAnimationFrame(animate);
    }
    animate();
}
setInterval(createFloatingParticle, 250);


// ===== MODO GALAXIA =====
let hue = 0;
setInterval(() => {
    hue++;
    document.body.style.filter = `hue-rotate(${hue}deg)`;
}, 40);

console.log("✨ script_global.js cargado correctamente");
