import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

a = 0.2
b = 0.2
c = 5.7

def rossler_step(state, dt=0.01):
    x, y, z = state
    dx = -y - z
    dy = x + a * y
    dz = b + z * (x - c)
    return x + dx*dt, y + dy*dt, z + dz*dt

def generate_rossler(n_steps=10000, dt=0.01):
    state = np.array([0.1, 0, 0])
    points = [state.copy()]
    for _ in range(n_steps):
        state = np.array(rossler_step(state, dt))
        points.append(state.copy())
    return np.array(points)

def animate_rossler():
    points = generate_rossler()
    fig = plt.figure()
    ax = fig.add_subplot(111, projection='3d')
    line, = ax.plot([], [], [], lw=0.5)
    ax.set_xlim(-15, 15)
    ax.set_ylim(-15, 15)
    ax.set_zlim(0, 30)
    def update(num):
        line.set_data(points[:num,0], points[:num,1])
        line.set_3d_properties(points[:num,2])
        return line,
    ani = FuncAnimation(fig, update, frames=len(points), interval=1, blit=True)
    plt.show()

if __name__ == "__main__":
    animate_rossler() 