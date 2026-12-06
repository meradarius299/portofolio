function setPointerPosition(event, element) {
  const rect = element.getBoundingClientRect();
  const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
  element.style.setProperty('--pointer-x', `${100 * x}%`);
  element.style.setProperty('--pointer-y', `${100 * y}%`);
  return { x, y };
}

export function mountPageEffects(container) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const map = container.querySelector('.feature-art');
  const cards = container.querySelector('.project-grid');
  const progress = container.querySelector('.scroll-progress');
  const root = document.documentElement;
  const controller = new AbortController();
  const { signal } = controller;

  const reveals = 'IntersectionObserver' in window ? new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in-view');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.1 }) : null;

  if (reveals) {
    for (const element of container.querySelectorAll('[data-reveal]')) reveals.observe(element);
  }

  function pointerMoves(event) {
    return pointer.matches && !motion.matches
      && !root.classList.contains('motion-paused') && event.pointerType !== 'touch';
  }

  map.addEventListener('pointermove', (event) => {
    if (!pointerMoves(event)) return;
    const { x, y } = setPointerPosition(event, map);
    map.style.setProperty('--map-x', `${(0.5 - x) * 18}px`);
    map.style.setProperty('--map-y', `${(0.5 - y) * 14}px`);
  }, { signal });

  map.addEventListener('pointerleave', () => {
    map.style.removeProperty('--map-x');
    map.style.removeProperty('--map-y');
  }, { signal });

  cards.addEventListener('pointermove', (event) => {
    if (!pointerMoves(event)) return;
    const card = event.target.closest('.card');
    if (card) setPointerPosition(event, card);
  }, { signal });

  let progressFrame = null;

  function updateProgress() {
    progressFrame = null;
    const range = root.scrollHeight - root.clientHeight;
    const fraction = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
    progress.style.setProperty('--reading-progress', fraction);
  }

  function scheduleProgress() {
    if (progressFrame === null) progressFrame = requestAnimationFrame(updateProgress);
  }

  window.addEventListener('scroll', scheduleProgress, { passive: true, signal });
  window.addEventListener('resize', scheduleProgress, { passive: true, signal });

  const pageSize = 'ResizeObserver' in window ? new ResizeObserver(scheduleProgress) : null;
  pageSize?.observe(document.body);
  updateProgress();

  return () => {
    controller.abort();
    reveals?.disconnect();
    pageSize?.disconnect();
    if (progressFrame !== null) cancelAnimationFrame(progressFrame);
  };
}
