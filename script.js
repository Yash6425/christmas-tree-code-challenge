const canvas = document.getElementById("treeCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const centerX = canvas.width / 2;
const baseY = canvas.height - 80;

/* ---------- Snow Particles ---------- */
let snowflakes = [];

for (let i = 0; i < 120; i++) {
    snowflakes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 3 + 1,
        speed: Math.random() * 1 + 0.5
    });
}

/* ---------- Draw Tree ---------- */
function drawTree() {
    ctx.fillStyle = "#0b6623";
    let width = 240;
    let height = 60;

    for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX, baseY - i * height);
        ctx.lineTo(centerX - width / 2, baseY - height - i * height);
        ctx.lineTo(centerX + width / 2, baseY - height - i * height);
        ctx.closePath();
        ctx.fill();
        width -= 40;
    }

    // trunk
    ctx.fillStyle = "#6b3e26";
    ctx.fillRect(centerX - 20, baseY, 40, 60);
}

/* ---------- Lights ---------- */
let angle = 0;
function drawLights() {
    for (let i = 0; i < 40; i++) {
        const radius = 100 + i * 2;
        const x = centerX + radius * Math.sin(angle + i);
        const y = baseY - i * 8;

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `hsl(${(angle * 100 + i * 20) % 360},100%,60%)`;
        ctx.fill();
    }
}

/* ---------- Star ---------- */
function drawStar() {
    ctx.beginPath();
    ctx.arc(centerX, baseY - 360, 12 + Math.sin(angle) * 4, 0, Math.PI * 2);
    ctx.fillStyle = "gold";
    ctx.shadowBlur = 20;
    ctx.shadowColor = "gold";
    ctx.fill();
    ctx.shadowBlur = 0;
}

/* ---------- Snow ---------- */
function drawSnow() {
    ctx.fillStyle = "white";
    snowflakes.forEach(s => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        s.y += s.speed;
        if (s.y > canvas.height) {
            s.y = 0;
            s.x = Math.random() * canvas.width;
        }
    });
}

/* ---------- Animation Loop ---------- */
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawSnow();
    drawTree();
    drawLights();
    drawStar();

    angle += 0.02;
    requestAnimationFrame(animate);
}

animate();

/* ---------- Resize ---------- */
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
