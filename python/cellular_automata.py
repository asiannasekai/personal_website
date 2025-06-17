import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

def animate_rule30(width=200, height=200):
    cells = np.zeros((height, width), dtype=int)
    cells[0, width//2] = 1
    for y in range(1, height):
        for x in range(width):
            left = cells[y-1, (x-1)%width]
            center = cells[y-1, x]
            right = cells[y-1, (x+1)%width]
            cells[y, x] = left ^ (center or right)
    fig, ax = plt.subplots()
    ax.axis('off')
    im = ax.imshow(cells, cmap='binary', interpolation='nearest')
    plt.show()

def animate_game_of_life(width=100, height=100, steps=200):
    grid = np.random.choice([0, 1], size=(height, width), p=[0.8, 0.2])
    fig, ax = plt.subplots()
    ax.axis('off')
    im = ax.imshow(grid, cmap='Blues', interpolation='nearest')
    def update(frame):
        nonlocal grid
        new_grid = np.zeros_like(grid)
        for y in range(height):
            for x in range(width):
                neighbors = np.sum(grid[max(0, y-1):min(height, y+2), max(0, x-1):min(width, x+2)]) - grid[y, x]
                if grid[y, x] and neighbors in [2, 3]:
                    new_grid[y, x] = 1
                elif not grid[y, x] and neighbors == 3:
                    new_grid[y, x] = 1
        grid = new_grid
        im.set_data(grid)
        return [im]
    ani = FuncAnimation(fig, update, frames=steps, interval=100, blit=True)
    plt.show()

if __name__ == "__main__":
    animate_rule30()
    animate_game_of_life() 