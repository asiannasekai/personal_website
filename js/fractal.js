// Fractal (Recursive Tree) Art Generator
function drawBranch(ctx, x, y, len, angle, depth, color) {
    if (depth === 0) return;
    const x2 = x + len * Math.cos(angle);
    const y2 = y + len * Math.sin(angle);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = depth;
    ctx.stroke();
    drawBranch(ctx, x2, y2, len * 0.7, angle - Math.PI/6, depth - 1, color);
    drawBranch(ctx, x2, y2, len * 0.7, angle + Math.PI/6, depth - 1, color);
}
export function animateFractal(canvas, color = 'rgba(0,100,0,0.7)') {
    const ctx = canvas.getContext('2d');
    let width = canvas.width;
    let height = canvas.height;
    let t = 0;
    function draw() {
        ctx.clearRect(0, 0, width, height);
        let angle = -Math.PI/2 + Math.sin(t) * Math.PI/8;
        drawBranch(ctx, width/2, height-20, 80, angle, 10, color);
        t += 0.01;
        requestAnimationFrame(draw);
    }
    draw();
} 