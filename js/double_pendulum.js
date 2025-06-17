// Double Pendulum Art Generator
function DoublePendulum(m1, m2, l1, l2, a1, a2, g = 1) {
    this.m1 = m1; this.m2 = m2; this.l1 = l1; this.l2 = l2;
    this.a1 = a1; this.a2 = a2; this.a1_v = 0; this.a2_v = 0; this.g = g;
}
DoublePendulum.prototype.step = function(dt = 0.04) {
    const {m1, m2, l1, l2, g} = this;
    let {a1, a2, a1_v, a2_v} = this;
    let num1 = -g * (2 * m1 + m2) * Math.sin(a1);
    let num2 = -m2 * g * Math.sin(a1 - 2 * a2);
    let num3 = -2 * Math.sin(a1 - a2) * m2;
    let num4 = a2_v * a2_v * l2 + a1_v * a1_v * l1 * Math.cos(a1 - a2);
    let den = l1 * (2 * m1 + m2 - m2 * Math.cos(2 * a1 - 2 * a2));
    let a1_a = (num1 + num2 + num3 * num4) / den;
    num1 = 2 * Math.sin(a1 - a2);
    num2 = a1_v * a1_v * l1 * (m1 + m2);
    num3 = g * (m1 + m2) * Math.cos(a1);
    num4 = a2_v * a2_v * l2 * m2 * Math.cos(a1 - a2);
    den = l2 * (2 * m1 + m2 - m2 * Math.cos(2 * a1 - 2 * a2));
    let a2_a = (num1 * (num2 + num3 + num4)) / den;
    this.a1_v += a1_a * dt;
    this.a2_v += a2_a * dt;
    this.a1 += this.a1_v * dt;
    this.a2 += this.a2_v * dt;
}
export function animateDoublePendulum(canvas, color = 'rgba(0,0,0,0.7)') {
    const ctx = canvas.getContext('2d');
    let width = canvas.width;
    let height = canvas.height;
    let dp = new DoublePendulum(1, 1, 100, 100, Math.PI/2, Math.PI/2);
    let trail = [];
    function draw() {
        ctx.clearRect(0, 0, width, height);
        dp.step();
        let x1 = width/2 + dp.l1 * Math.sin(dp.a1);
        let y1 = 100 + dp.l1 * Math.cos(dp.a1);
        let x2 = x1 + dp.l2 * Math.sin(dp.a2);
        let y2 = y1 + dp.l2 * Math.cos(dp.a2);
        trail.push([x2, y2]);
        ctx.beginPath();
        ctx.moveTo(width/2, 100);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < trail.length-1; i++) {
            ctx.moveTo(trail[i][0], trail[i][1]);
            ctx.lineTo(trail[i+1][0], trail[i+1][1]);
        }
        ctx.strokeStyle = 'rgba(0,150,255,0.3)';
        ctx.lineWidth = 1;
        ctx.stroke();
        requestAnimationFrame(draw);
    }
    draw();
} 