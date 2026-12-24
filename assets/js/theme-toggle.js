(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('.mi-switch');
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const next = root.dataset.skin === 'dark' ? 'light' : 'dark';
    root.dataset.skin = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // The switch still works for this page when browser storage is disabled.
    }
    document.dispatchEvent(new Event('themechange'));
  });

  for (const picture of document.querySelectorAll('.mi-picture')) {
    const label = picture.getAttribute('aria-label');
    picture.disabled = false;
    picture.addEventListener('click', () => {
      const open = picture.closest('article').classList.toggle('mi-expanded');
      picture.setAttribute('aria-expanded', String(open));
      picture.setAttribute('aria-label', open ? label.replace('Enlarge', 'Reduce') : label);
    });
  }

  const print = document.querySelector('[data-print]');
  if (print) {
    print.hidden = false;
    print.addEventListener('click', () => window.print());
  }
})();
