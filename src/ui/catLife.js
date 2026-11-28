// =====================================================================
// Живой котик: глаза и уши поворачиваются в сторону курсора мышки.
// Здесь только считается направление на курсор (--look-x, --look-y от -1 до 1)
// для каждого котика на экране; само движение описано в CSS («Живой котик»).
// На телефоне курсора нет — там котик просто моргает и покачивает хвостом.
// =====================================================================
export function setupCatLife() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let x = 0;
  let y = 0;
  let queued = false;

  const update = () => {
    queued = false;
    for (const svg of document.querySelectorAll('svg.mascot')) {
      const r = svg.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight || r.width === 0) continue;
      // Глаза примерно на 45 % высоты картинки.
      const dx = x - (r.left + r.width / 2);
      const dy = y - (r.top + r.height * 0.45);
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, dist / 160); // близко к котику — смотрит мягче
      svg.style.setProperty('--look-x', ((dx / dist) * strength).toFixed(2));
      svg.style.setProperty('--look-y', ((dy / dist) * strength).toFixed(2));
    }
  };

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX;
    y = e.clientY;
    if (!queued) {
      queued = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
}
