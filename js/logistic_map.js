// Logistic Map Bifurcation Diagram Art Generator
export function animateLogisticMap(canvas, color = 'rgba(0,200,0,0.7)') {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    function draw() {
        ctx.clearRect(0, 0, width, height);
        for (let r = 2.5; r < 4.0; r += 0.001) {
            let x = 0.5;
            for (let i = 0; i < 100; i++) {
                x = r * x * (1 - x);
            }
            for (let i = 0; i < 100; i++) {
                x = r * x * (1 - x);
                const px = (r - 2.5) / 1.5 * width;
                const py = height - x * height;
                ctx.fillStyle = color;
                ctx.fillRect(px, py, 1, 1);
            }
        }
    }
    draw();
} 