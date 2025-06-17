import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

def double_pendulum_step(state, m1, m2, l1, l2, g=1, dt=0.04):
    a1, a2, a1_v, a2_v = state
    num1 = -g * (2 * m1 + m2) * np.sin(a1)
    num2 = -m2 * g * np.sin(a1 - 2 * a2)
    num3 = -2 * np.sin(a1 - a2) * m2
    num4 = a2_v * a2_v * l2 + a1_v * a1_v * l1 * np.cos(a1 - a2)
    den = l1 * (2 * m1 + m2 - m2 * np.cos(2 * a1 - 2 * a2))
    a1_a = (num1 + num2 + num3 * num4) / den
    num1 = 2 * np.sin(a1 - a2)
    num2 = a1_v * a1_v * l1 * (m1 + m2)
    num3 = g * (m1 + m2) * np.cos(a1)
    num4 = a2_v * a2_v * l2 * m2 * np.cos(a1 - a2)
    den = l2 * (2 * m1 + m2 - m2 * np.cos(2 * a1 - 2 * a2))
    a2_a = (num1 * (num2 + num3 + num4)) / den
    a1_v += a1_a * dt
    a2_v += a2_a * dt
    a1 += a1_v * dt
    a2 += a2_v * dt
    return a1, a2, a1_v, a2_v

def animate_double_pendulum():
    m1, m2, l1, l2 = 1, 1, 1, 1
    state = [np.pi/2, np.pi/2, 0, 0]
    trail = []
    fig, ax = plt.subplots()
    ax.set_aspect('equal')
    ax.set_xlim(-2, 2)
    ax.set_ylim(-2, 2)
    line, = ax.plot([], [], 'o-', lw=2)
    trail_line, = ax.plot([], [], '-', color='blue', alpha=0.3)
    def update(frame):
        nonlocal state
        state = double_pendulum_step(state, m1, m2, l1, l2)
        x1 = l1 * np.sin(state[0])
        y1 = -l1 * np.cos(state[0])
        x2 = x1 + l2 * np.sin(state[1])
        y2 = y1 - l2 * np.cos(state[1])
        trail.append([x2, y2])
        line.set_data([0, x1, x2], [0, y1, y2])
        trail_arr = np.array(trail)
        trail_line.set_data(trail_arr[:,0], trail_arr[:,1])
        return line, trail_line
    ani = FuncAnimation(fig, update, frames=500, interval=20, blit=True)
    plt.show()

if __name__ == "__main__":
    animate_double_pendulum() 