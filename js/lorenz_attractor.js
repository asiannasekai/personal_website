// Lorenz Attractor Art Generator
// Adapted for animated, interactive art

const lorenzParams = { sigma: 10, rho: 28, beta: 8/3 };

function lorenzStep([x, y, z], dt = 0.01) {
    const { sigma, rho, beta } = lorenzParams;
    const dx = sigma * (y - x);
    const dy = x * (rho - z) - y;
    const dz = x * y - beta * z;
    return [x + dx * dt, y + dy * dt, z + dz * dt];
}

export function animateLorenz(canvas, color = 'rgba(0,150,255,0.7)') {
    const ctx = canvas.getContext('2d');
    let point = [0.1, 0, 0];
    let points = [];
    let width = canvas.width;
    let height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    function draw() {
        for (let i = 0; i < 10; i++) {
            point = lorenzStep(point);
            points.push([...point]);
        }
        ctx.save();
        ctx.translate(width/2, height/2);
        ctx.scale(8, 8);
        ctx.beginPath();
        for (let i = 0; i < points.length-1; i++) {
            ctx.moveTo(points[i][0], points[i][2]);
            ctx.lineTo(points[i+1][0], points[i+1][2]);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.2;
        ctx.stroke();
        ctx.restore();
        requestAnimationFrame(draw);
    }
    draw();
} 