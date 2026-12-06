export function mountSky(canvas, onPauseAvailability) {
  const context = canvas.getContext('2d');
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const stars = Array.from({ length: 155 }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: 0.3 + Math.random() ** 2 * 1.05,
    alpha: 0.13 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    speed: 0.5 + Math.random() * 0.85
  }));
  const constellations = [
    [[.62, .28], [.71, .22], [.79, .31], [.86, .25], [.9, .39], [.82, .46]],
    [[.12, .57], [.21, .5], [.26, .63], [.36, .59], [.4, .69]],
    [[.57, .41], [.64, .5], [.73, .45], [.81, .56], [.89, .52]]
  ];

  let width = 0;
  let height = 0;
  let frame = null;
  let lastTime = null;
  let elapsed = 0;
  let paused = false;

  function dot(x, y, radius, alpha) {
    context.fillStyle = `rgba(211, 255, 227, ${alpha})`;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fill();
  }

  function drawConstellation(seconds) {
    const cycle = 16;
    const time = seconds % cycle;
    const shape = constellations[Math.floor(seconds / cycle) % constellations.length];
    const visible = Math.max(0, Math.min(1, (time - 0.5) / 1.2, (cycle - time) / 3.5));
    const segments = Math.min(shape.length - 1, Math.max(0, (time - 0.5) * 1.5));
    if (visible === 0) return;

    const drift = Math.sin(seconds * 0.18) * 8;
    const point = ([x, y]) => [x * width + drift, y * height];
    context.strokeStyle = `rgba(157, 241, 192, ${0.42 * visible})`;
    context.lineWidth = 0.85;
    context.beginPath();
    context.moveTo(...point(shape[0]));
    for (let index = 0; index < segments; index += 1) {
      const [x, y] = point(shape[index]);
      const [nextX, nextY] = point(shape[index + 1]);
      const drawn = Math.min(1, segments - index);
      context.lineTo(x + (nextX - x) * drawn, y + (nextY - y) * drawn);
    }
    context.stroke();

    for (let index = 0; index <= Math.floor(segments); index += 1) {
      const [x, y] = point(shape[index]);
      dot(x, y, 4.2, visible * 0.11);
      dot(x, y, 1.65, visible * 0.76);
    }
  }

  function drawHorizon(seconds) {
    const drift = Math.sin(seconds * 0.12) * 10;
    context.fillStyle = 'rgba(7, 12, 9, 0.61)';
    context.beginPath();
    context.moveTo(0, height * .92);
    context.bezierCurveTo(width * .36, height * .76 + drift, width * .54, height * 1.04, width, height * .87);
    context.lineTo(width, height);
    context.lineTo(0, height);
    context.closePath();
    context.fill();
  }

  function render(time) {
    context.clearRect(0, 0, width, height);
    const seconds = time / 1000;
    const count = width < 650 ? 78 : stars.length;
    for (const star of stars.slice(0, count)) {
      const twinkle = 0.72 + Math.sin(seconds * star.speed + star.phase) * 0.28;
      dot(star.x * width + Math.sin(seconds * 0.12 + star.phase) * 4,
        star.y * height, star.radius, star.alpha * twinkle);
    }
    drawConstellation(seconds);
    drawHorizon(seconds);
  }

  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    render(reducedMotion.matches ? 5200 : elapsed);
  }

  function tick(time) {
    if (lastTime === null) lastTime = time;
    const step = time - lastTime;
    if (step >= 32) {
      elapsed += step;
      lastTime = time;
      render(elapsed);
    }
    frame = requestAnimationFrame(tick);
  }

  function syncMotion() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastTime = null;
    const still = paused || reducedMotion.matches;
    document.documentElement.classList.toggle('motion-paused', still);
    onPauseAvailability(!reducedMotion.matches);
    if (reducedMotion.matches) render(5200);
    if (!still && !document.hidden) frame = requestAnimationFrame(tick);
  }

  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  window.addEventListener('resize', resize, { passive: true });

  resize();
  syncMotion();

  return {
    setPaused(nextPaused) {
      if (paused === nextPaused) return;
      paused = nextPaused;
      syncMotion();
    },
    dispose() {
      if (frame !== null) cancelAnimationFrame(frame);
      reducedMotion.removeEventListener('change', syncMotion);
      document.removeEventListener('visibilitychange', syncMotion);
      window.removeEventListener('resize', resize);
      document.documentElement.classList.remove('motion-paused');
    },
  };
}
