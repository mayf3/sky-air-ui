(() => {
  const appearance = document.getElementById('appearance');
  if (!appearance) return;
  const mark = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  mark.setAttribute('width', '16');
  mark.setAttribute('height', '16');
  mark.setAttribute('viewBox', '0 0 16 16');
  mark.setAttribute('aria-hidden', 'true');
  mark.innerHTML = '<circle cx="8" cy="8" r="6.25" stroke="currentColor" stroke-width="1.25" fill="none"/><path d="M8 2a6 6 0 0 1 0 12Z" fill="currentColor"/>';
  function display() {
    const dark = document.body.dataset.theme === 'dark';
    appearance.replaceChildren(mark, dark ? '切换到浅色' : '切换到深色');
  }
  appearance.addEventListener('click', () => {
    const dark = document.body.dataset.theme !== 'dark';
    document.body.dataset.theme = dark ? 'dark' : 'light';
    for (const transition of document.getAnimations()) {
      if (transition.transitionProperty?.endsWith('color')) transition.finish();
    }
    display();
  });
  display();
})();
