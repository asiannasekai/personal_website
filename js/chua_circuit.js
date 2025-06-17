// Chua's Circuit Art Generator
const chuaParams = { alpha: 15.6, beta: 28, m0: -1.143, m1: -0.714 };
function chuaStep([x, y, z], dt = 0.01) {
    const { alpha, beta, m0, m1 } = chuaParams;
    function h(x) {
        return m1 * x + 0.5 * (m0 - m1) * (Math.abs(x + 1) - Math.abs(x - 1));
    }
    const dx = alpha * (y - x - h(x));
    const dy = x - y + z;
    const dz = -beta * y;
    return [x + dx * dt, y + dy * dt, z + dz * dt];
}
export function animateChua(canvas, color = 'rgba(255,0,255,0.7)') {
    const ctx = canvas.getContext('2d');
    let point = [0.7, 0, 0];
    let points = [];
    let width = canvas.width;
    let height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    function draw() {
        for (let i = 0; i < 10; i++) {
            point = chuaStep(point);
            points.push([...point]);
        }
        ctx.save();
        ctx.translate(width/2, height/2);
        ctx.scale(60, 60);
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