import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

sigma = 10
rho = 28
beta = 8/3

def lorenz_step(state, dt=0.01):
    x, y, z = state
    dx = sigma * (y - x)
    dy = x * (rho - z) - y
    dz = x * y - beta * z
    return x + dx*dt, y + dy*dt, z + dz*dt

def generate_lorenz(n_steps=10000, dt=0.01):
    state = np.array([0.1, 0, 0])
    points = [state.copy()]
    for _ in range(n_steps):
        state = np.array(lorenz_step(state, dt))
        points.append(state.copy())
    return np.array(points)

def animate_lorenz():
    points = generate_lorenz()
    fig = plt.figure()
    ax = fig.add_subplot(111, projection='3d')
    line, = ax.plot([], [], [], lw=0.5)
    ax.set_xlim(-20, 20)
    ax.set_ylim(-30, 30)
    ax.set_zlim(0, 50)
    def update(num):
        line.set_data(points[:num,0], points[:num,1])
        line.set_3d_properties(points[:num,2])
        return line,
    ani = FuncAnimation(fig, update, frames=len(points), interval=1, blit=True)
    plt.show()

if __name__ == "__main__":
    animate_lorenz() 