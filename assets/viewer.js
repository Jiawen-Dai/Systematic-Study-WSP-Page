const viewer = document.querySelector('dialog');
const imageArea = viewer.querySelector('.viewer-body');
const fullSize = imageArea.querySelector('img');

for (const trigger of document.querySelectorAll('figure button')) {
  trigger.addEventListener('click', () => {
    const image = trigger.querySelector('img');
    if (!viewer.showModal) {
      window.location.assign(image.src);
      return;
    }
    const caption = trigger.parentElement.querySelector('figcaption');
    viewer.querySelector('h2').textContent = trigger.dataset.title;
    viewer.querySelector('.viewer-caption').textContent = caption?.textContent || '';
    fullSize.alt = image.alt;
    fullSize.src = image.src;
    viewer.showModal();
    imageArea.scrollTop = imageArea.scrollLeft = 0;
  });
}

viewer.querySelector('.close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
