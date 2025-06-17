// Henon Map Art Generator
const henonParams = { a: 1.4, b: 0.3 };
function henonStep([x, y]) {
    const { a, b } = henonParams;
    const x1 = 1 - a * x * x + y;
    const y1 = b * x;
    return [x1, y1];
}
export function animateHenon(canvas, color = 'rgba(255,0,0,0.7)') {
    const ctx = canvas.getContext('2d');
    let point = [0.1, 0];
    let points = [];
    let width = canvas.width;
    let height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    function draw() {
        for (let i = 0; i < 100; i++) {
            point = henonStep(point);
            points.push([...point]);
        }
        ctx.save();
        ctx.translate(width/2, height/2);
        ctx.scale(200, 200);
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