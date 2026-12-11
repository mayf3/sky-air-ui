(() => {
  const appearance = document.getElementById('appearance');
  appearance.addEventListener('click', () => {
    const dark = document.body.dataset.theme !== 'dark';
    document.body.dataset.theme = dark ? 'dark' : 'light';
    // The canvas swaps immediately. Keep button text and row fills in sync with it.
    for (const transition of document.getAnimations()) {
      if (transition.transitionProperty?.endsWith('color')) transition.finish();
    }
    appearance.textContent = dark ? '切换到浅色' : '切换到深色';
  });
})();
