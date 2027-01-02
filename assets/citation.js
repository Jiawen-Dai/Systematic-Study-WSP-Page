(() => {
  const button = document.getElementById('copy-citation');
  const label = button.querySelector('span');
  const entry = document.getElementById('bibtex');
  let reset;

  button.addEventListener('click', async () => {
    clearTimeout(reset);
    try {
      await navigator.clipboard.writeText(entry.textContent);
      label.textContent = 'Copied';
    } catch {
      // Browsers can block clipboard access. Select only the entry for manual copying.
      const selection = window.getSelection();
      selection.selectAllChildren(entry);
      label.textContent = 'Selected';
    }
    reset = setTimeout(() => { label.textContent = 'Copy'; }, 2400);
  });
  button.hidden = false;
})();
