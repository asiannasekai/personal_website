// Rossler Attractor Art Generator
const rosslerParams = { a: 0.2, b: 0.2, c: 5.7 };
function rosslerStep([x, y, z], dt = 0.01) {
    const { a, b, c } = rosslerParams;
    const dx = -y - z;
    const dy = x + a * y;
    const dz = b + z * (x - c);
    return [x + dx * dt, y + dy * dt, z + dz * dt];
}
export function animateRossler(canvas, color = 'rgba(255,100,0,0.7)') {
    const ctx = canvas.getContext('2d');
    let point = [0.1, 0, 0];
    let points = [];
    let width = canvas.width;
    let height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    function draw() {
        for (let i = 0; i < 10; i++) {
            point = rosslerStep(point);
            points.push([...point]);
        }
        ctx.save();
        ctx.translate(width/2, height/2);
        ctx.scale(40, 40);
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