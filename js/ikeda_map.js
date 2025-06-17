// Ikeda Map Art Generator
const ikedaParams = { u: 0.918, k: 0.4, p: 6.0 };
function ikedaStep([x, y]) {
    const { u, k, p } = ikedaParams;
    const t = p - k / (1 + x * x + y * y);
    const x1 = 1 + u * (x * Math.cos(t) - y * Math.sin(t));
    const y1 = u * (x * Math.sin(t) + y * Math.cos(t));
    return [x1, y1];
}
export function animateIkeda(canvas, color = 'rgba(200,0,200,0.7)') {
    const ctx = canvas.getContext('2d');
    let point = [0.1, 0];
    let points = [];
    let width = canvas.width;
    let height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    function draw() {
        for (let i = 0; i < 100; i++) {
            point = ikedaStep(point);
            points.push([...point]);
        }
        ctx.save();
        ctx.translate(width/2, height/2);
        ctx.scale(100, 100);
        ctx.beginPath();
        for (let i = 0; i < points.length-1; i++) {
            ctx.moveTo(points[i][0], points[i][1]);
            ctx.lineTo(points[i+1][0], points[i+1][1]);
        }
        ctx.strokeStyle = color;
        ctx.lineWidth = 0.2;
        ctx.stroke();
        ctx.restore();
        requestAnimationFrame(draw);
    }
    draw();
} 