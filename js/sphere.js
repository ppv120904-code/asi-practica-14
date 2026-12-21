// Ilustración de portada. La malla y sus órbitas se dibujan una sola vez.
// Las coordenadas son decorativas y no corresponden a mediciones.
(function drawSphere() {
    const canvas = document.getElementById("network");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(2, 2);
    ctx.translate(300, 275);
    const tau = Math.PI * 2;
    const radius = 186;
    let seed = 14;
    function random() {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    }

    function dot(x, y, size, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, tau);
        ctx.fill();
    }

    function glow(x, y, size, color) {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, "transparent");
        dot(x, y, size, gradient);
    }

    function node(x, y, size, rgb) {
        glow(x, y, size * 9, `rgba(${rgb},.4)`);
        glow(x, y, size * 3, `rgb(${rgb})`);
        dot(x, y, size, "#d4fff8");
    }

    function orbit(rx, ry, angle, color, start = 0, end = tau) {
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, angle, start, end);
        ctx.stroke();
    }

    // Los anillos exteriores y las marcas de escala se separan de la red.
    ctx.lineWidth = 0.7;
    glow(0, -25, 270, "#00dfc035");
    glow(60, 75, 196, "#2c62e02a");
    for (let i = 0; i < 540; i++) {
        const x = random() * 592 - 296;
        const y = random() * 506 - 253;
        const color = y > 45 ? "100,170,255" : "59,238,218";
        dot(x, y, random() * 1.15, `rgba(${color},${random() * 0.8})`);
    }
    orbit(217, 217, 0, "#56ddda40");
    orbit(245, 245, 0, "#56ddda22", 3.08, 5.42);
    orbit(245, 245, 0, "#56ddda22", 0.03, 2.4);
    ctx.setLineDash([1.2, 4]);
    orbit(227, 227, 0, "#6cf6ec88");
    ctx.setLineDash([]);
    for (let i = 0; i < 120; i++) {
        ctx.rotate(tau / 120);
        ctx.fillStyle = i % 5 ? "#61e9e648" : "#79ede799";
        ctx.fillRect(216, 0, i % 5 ? 3 : 7, 0.8);
    }
    orbit(267, 100, -0.44, "#5cf9df80");
    orbit(242, 122, 0.82, "#7bcee74a");
    orbit(256, 87, -0.38, "#3bc4fa35");
    node(-232, 123, 2.6, "47,224,255");
    node(184, -115, 2.8, "41,255,194");
    node(199, 86, 2.3, "140,134,255");

    // Degradado de profundidad y ondas de partículas sobre una superficie esférica.
    const body = ctx.createLinearGradient(-60, -185, 63, 180);
    body.addColorStop(0, "#0b4443");
    body.addColorStop(0.35, "#05242e");
    body.addColorStop(0.72, "#041727");
    body.addColorStop(1, "#171b41");
    dot(0, 0, radius, body);
    ctx.globalCompositeOperation = "lighter";
    const tint = ctx.createLinearGradient(-60, -179, 50, 180);
    tint.addColorStop(0, "#45ffc1");
    tint.addColorStop(0.37, "#13e6ca");
    tint.addColorStop(0.63, "#13bbf7");
    tint.addColorStop(1, "#9574ff");
    for (let i = 0; i < 145; i++) {
        const latitude = (i / 144 - 0.5) * Math.PI;
        const steps = Math.round(158 * Math.cos(latitude)) + 6;
        ctx.beginPath();
        for (let j = 0; j <= steps; j++) {
            const longitude = j / steps * tau;
            const wave = 0.23 * Math.sin(longitude * 3 + latitude * 4)
                + 0.14 * Math.cos(longitude * 2 - latitude * 6);
            const theta = latitude + wave * Math.cos(latitude);
            const r = radius * Math.cos(theta);
            const x = r * Math.cos(longitude);
            const z = r * Math.sin(longitude);
            const y = radius * Math.sin(theta);
            const px = x * 0.94 + y * 0.342;
            const py = y * 0.94 - x * 0.342;
            ctx.globalAlpha = (z < 0 ? 0.12 : 0.44) * (0.28 + random() * 0.95);
            ctx.fillStyle = tint;
            const size = z < 0 ? 0.9 : 0.85 + random() * 0.84;
            ctx.fillRect(px, py, size, size);
            ctx.lineTo(px, py);
        }
        ctx.lineWidth = 0.48;
        ctx.globalAlpha = i % 6 === 0 ? 0.26 : 0.066;
        ctx.strokeStyle = tint;
        ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Enlaces entre vecinos de la semiesfera visible, con nodos de distintas intensidades.
    const nodes = [];
    for (let i = 0; i < 280; i++) {
        const z = random();
        const angle = random() * tau;
        const r = Math.sqrt(1 - z * z) * (radius + random() * 9);
        const x = r * Math.cos(angle);
        const y = r * Math.sin(angle);
        for (const other of nodes) {
            const distance = Math.hypot(x - other.x, y - other.y, (z - other.z) * radius);
            if (distance > 68) continue;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(other.x, other.y);
            ctx.globalAlpha = (1 - distance / 68) * 0.76;
            ctx.lineWidth = 0.73;
            ctx.strokeStyle = tint;
            ctx.stroke();
        }
        nodes.push({x, y, z});
    }
    ctx.globalAlpha = 1;
    for (const {x, y} of nodes) {
        const rgb = y < -20 ? "30,255,183" : y < 72 ? "22,216,255" : "120,93,255";
        if (random() > 0.79) node(x, y, 0.8 + random() * 1.9, rgb);
        else dot(x, y, 0.6 + random() * 1.1, `rgba(${rgb},.85)`);
    }
    orbit(186, 186, 0, tint);
    orbit(267, 100, -0.44, "#60ffee67", 0.2, 3.04);
    orbit(242, 122, 0.82, "#71cdff46", 2.9, 5.6);
})();
