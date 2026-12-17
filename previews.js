const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const previews = Array.from(document.querySelectorAll('[data-preview]'), (figure) => {
  const video = figure.querySelector('video');
  const button = figure.querySelector('button');
  return { figure, video, button, near: false, inView: false, paused: false };
});

function pausePreview(preview) {
  preview.video.pause();
}

function updatePreview(preview) {
  const { video, button, figure } = preview;
  const active = !reducedMotion.matches && !document.hidden && !preview.paused;

  if (active && preview.near && !video.hasAttribute('src')) {
    video.src = video.dataset.src;
    video.preload = 'auto';
  }

  if (active && preview.inView) {
    video.muted = true;
    video.play().catch(() => {
      if (!preview.paused && video.paused) figure.classList.remove('is-playing');
    });
  } else {
    pausePreview(preview);
  }

  if (reducedMotion.matches) {
    button.hidden = true;
    figure.classList.remove('is-playing');
  } else if (figure.classList.contains('is-playing')) {
    button.hidden = false;
  }
}

if ('IntersectionObserver' in window) {
  const byFigure = new Map(previews.map((preview) => [preview.figure, preview]));

  function observe(flag, options) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const preview = byFigure.get(entry.target);
        preview[flag] = entry.isIntersecting;
        updatePreview(preview);
      }
    }, options);
    for (const { figure } of previews) observer.observe(figure);
  }

  for (const preview of previews) {
    const { video, figure, button } = preview;
    video.addEventListener('playing', () => {
      figure.classList.add('is-playing');
      button.hidden = false;
    });
    video.addEventListener('error', () => {
      figure.classList.remove('is-playing');
      button.hidden = true;
    });
    button.addEventListener('click', () => {
      preview.paused = !preview.paused;
      button.textContent = preview.paused ? '播放' : '暫停';
      button.setAttribute('aria-label', `${button.textContent}${button.dataset.project}預覽`);
      updatePreview(preview);
    });
  }

  observe('near', { rootMargin: '160px 0px' });
  observe('inView', { threshold: 0.18 });
  const refresh = () => previews.forEach(updatePreview);
  reducedMotion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
}
