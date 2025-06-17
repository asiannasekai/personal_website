import numpy as np
import matplotlib.pyplot as plt

def logistic_map(r, x):
    return r * x * (1 - x)

def bifurcation_diagram():
    n = 10000
    last = 100
    r = np.linspace(2.5, 4.0, n)
    x = 1e-5 * np.ones(n)
    plt.figure(figsize=(10, 7))
    for i in range(1000):
        x = logistic_map(r, x)
        if i >= (1000 - last):
            plt.plot(r, x, ',k', alpha=0.25)
    plt.title('Logistic Map Bifurcation Diagram')
    plt.xlabel('r')
    plt.ylabel('x')
    plt.show()

if __name__ == "__main__":
    bifurcation_diagram() 