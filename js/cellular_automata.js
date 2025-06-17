// Cellular Automata Art Generator
export function animateRule30(canvas, color = 'rgba(0,0,0,0.7)') {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    let cells = new Array(width).fill(0);
    cells[Math.floor(width/2)] = 1;
    let y = 0;
    function draw() {
        if (y >= height) return;
        for (let x = 0; x < width; x++) {
            if (cells[x]) {
                ctx.fillStyle = color;
                ctx.fillRect(x, y, 1, 1);
            }
        }
        let newCells = new Array(width).fill(0);
        for (let x = 0; x < width; x++) {
            let left = cells[(x-1+width)%width];
            let center = cells[x];
            let right = cells[(x+1)%width];
            newCells[x] = left ^ (center || right);
        }
        cells = newCells;
        y++;
        requestAnimationFrame(draw);
    }
    draw();
}

export function animateGameOfLife(canvas, color = 'rgba(0,0,200,0.7)') {
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const cellSize = 5;
    const cols = Math.floor(width / cellSize);
    const rows = Math.floor(height / cellSize);
    let grid = Array.from({length: rows}, () => Array.from({length: cols}, () => Math.random() > 0.8 ? 1 : 0));
    function draw() {
        ctx.clearRect(0, 0, width, height);
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                if (grid[y][x]) {
                    ctx.fillStyle = color;
                    ctx.fillRect(x*cellSize, y*cellSize, cellSize, cellSize);
                }
            }
        }
        let newGrid = Array.from({length: rows}, () => Array(cols).fill(0));
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                let neighbors = 0;
                for (let dy = -1; dy <= 1; dy++) {
                    for (let dx = -1; dx <= 1; dx++) {
                        if (dx === 0 && dy === 0) continue;
                        let ny = (y + dy + rows) % rows;
                        let nx = (x + dx + cols) % cols;
                        neighbors += grid[ny][nx];
                    }
                }
                if (grid[y][x] && (neighbors === 2 || neighbors === 3)) newGrid[y][x] = 1;
                else if (!grid[y][x] && neighbors === 3) newGrid[y][x] = 1;
            }
        }
        grid = newGrid;
        requestAnimationFrame(draw);
    }
    draw();
} 