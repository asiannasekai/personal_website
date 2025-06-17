// Chaos Portfolio: Stitched Animation
import { animateLorenz } from './lorenz_attractor.js';
import { animateRossler } from './rossler_attractor.js';
import { animateIkeda } from './ikeda_map.js';
import { animateLogisticMap } from './logistic_map.js';
import { animateFractal } from './fractal.js';
import { animateDoublePendulum } from './double_pendulum.js';
import { animateRule30, animateGameOfLife } from './cellular_automata.js';
import { animateHenon } from './henon_map.js';
import { animateChua } from './chua_circuit.js';

const models = [
  { name: 'Lorenz Attractor', animate: animateLorenz, duration: 5000 },
  { name: 'Rossler Attractor', animate: animateRossler, duration: 5000 },
  { name: 'Ikeda Map', animate: animateIkeda, duration: 5000 },
  { name: 'Logistic Map', animate: animateLogisticMap, duration: 5000 },
  { name: 'Fractal', animate: animateFractal, duration: 5000 },
  { name: 'Double Pendulum', animate: animateDoublePendulum, duration: 5000 },
  { name: 'Rule 30', animate: animateRule30, duration: 5000 },
  { name: 'Game of Life', animate: animateGameOfLife, duration: 5000 },
  { name: 'Henon Map', animate: animateHenon, duration: 5000 },
  { name: 'Chua Circuit', animate: animateChua, duration: 5000 }
];

let currentModelIndex = 0;
let animationId = null;

export function startChaosPortfolio(canvas) {
  const ctx = canvas.getContext('2d');
  const width = canvas.width;
  const height = canvas.height;
  const titleElement = document.createElement('div');
  titleElement.style.position = 'absolute';
  titleElement.style.top = '10px';
  titleElement.style.left = '10px';
  titleElement.style.color = 'white';
  titleElement.style.fontSize = '20px';
  canvas.parentNode.appendChild(titleElement);

  function runModel() {
    if (currentModelIndex >= models.length) {
      currentModelIndex = 0;
    }
    const model = models[currentModelIndex];
    titleElement.textContent = model.name;
    ctx.clearRect(0, 0, width, height);
    model.animate(canvas);
    setTimeout(() => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      currentModelIndex++;
      runModel();
    }, model.duration);
  }
  runModel();
} 