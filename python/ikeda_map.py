import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

u = 0.918
k = 0.4
p = 6.0

def ikeda_step(state):
    x, y = state
    t = p - k / (1 + x * x + y * y)
    x1 = 1 + u * (x * np.cos(t) - y * np.sin(t))
    y1 = u * (x * np.sin(t) + y * np.cos(t))
    return x1, y1

def generate_ikeda(n_steps=10000):
    state = np.array([0.1, 0])
    points = [state.copy()]
    for _ in range(n_steps):
        state = np.array(ikeda_step(state))
        points.append(state.copy())
    return np.array(points)

def animate_ikeda():
    points = generate_ikeda()
    fig, ax = plt.subplots()
    line, = ax.plot([], [], lw=0.5)
    ax.set_xlim(-2, 2)
    ax.set_ylim(-2, 2)
    def update(num):
        line.set_data(points[:num,0], points[:num,1])
        return line,
    ani = FuncAnimation(fig, update, frames=len(points), interval=1, blit=True)
    plt.show()

if __name__ == "__main__":
    animate_ikeda() 