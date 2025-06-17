import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

alpha = 15.6
beta = 28
m0 = -1.143
m1 = -0.714

def h(x):
    return m1 * x + 0.5 * (m0 - m1) * (np.abs(x + 1) - np.abs(x - 1))

def chua_step(state, dt=0.01):
    x, y, z = state
    dx = alpha * (y - x - h(x))
    dy = x - y + z
    dz = -beta * y
    return x + dx*dt, y + dy*dt, z + dz*dt

def generate_chua(n_steps=10000, dt=0.01):
    state = np.array([0.7, 0, 0])
    points = [state.copy()]
    for _ in range(n_steps):
        state = np.array(chua_step(state, dt))
        points.append(state.copy())
    return np.array(points)

def animate_chua():
    points = generate_chua()
    fig = plt.figure()
    ax = fig.add_subplot(111, projection='3d')
    line, = ax.plot([], [], [], lw=0.5)
    ax.set_xlim(-2, 2)
    ax.set_ylim(-2, 2)
    ax.set_zlim(-0.5, 0.5)
    def update(num):
        line.set_data(points[:num,0], points[:num,2])
        line.set_3d_properties(points[:num,1])
        return line,
    ani = FuncAnimation(fig, update, frames=len(points), interval=1, blit=True)
    plt.show()

if __name__ == "__main__":
    animate_chua() 