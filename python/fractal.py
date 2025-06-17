import matplotlib.pyplot as plt
import numpy as np
from matplotlib.animation import FuncAnimation

def draw_branch(ax, x, y, length, angle, depth):
    if depth == 0:
        return
    x2 = x + length * np.cos(angle)
    y2 = y + length * np.sin(angle)
    ax.plot([x, x2], [y, y2], color='green', lw=depth)
    draw_branch(ax, x2, y2, length * 0.7, angle - np.pi/6, depth - 1)
    draw_branch(ax, x2, y2, length * 0.7, angle + np.pi/6, depth - 1)

def animate_fractal():
    fig, ax = plt.subplots()
    ax.set_aspect('equal')
    ax.axis('off')
    def update(frame):
        ax.clear()
        ax.set_aspect('equal')
        ax.axis('off')
        angle = -np.pi/2 + np.sin(frame * 0.05) * np.pi/8
        draw_branch(ax, 0, -1, 1, angle, 10)
    ani = FuncAnimation(fig, update, frames=100, interval=50)
    plt.show()

if __name__ == "__main__":
    animate_fractal() 