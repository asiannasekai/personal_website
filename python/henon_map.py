import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

a = 1.4
b = 0.3

def henon_step(state):
    x, y = state
    x1 = 1 - a * x * x + y
    y1 = b * x
    return x1, y1

def generate_henon(n_steps=10000):
    state = np.array([0.1, 0])
    points = [state.copy()]
    for _ in range(n_steps):
        state = np.array(henon_step(state))
        points.append(state.copy())
    return np.array(points)

def animate_henon():
    points = generate_henon()
    fig, ax = plt.subplots()
    line, = ax.plot([], [], lw=0.5)
    ax.set_xlim(-1.5, 1.5)
    ax.set_ylim(-0.5, 0.5)
    def update(num):
        line.set_data(points[:num,0], points[:num,1])
        return line,
    ani = FuncAnimation(fig, update, frames=len(points), interval=1, blit=True)
    plt.show()

if __name__ == "__main__":
    animate_henon() 