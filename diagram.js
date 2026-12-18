const diagramDialog = document.getElementById('diagram-dialog');
const diagramLink = document.querySelector('.diagram-link');
const enlargeButton = document.getElementById('zoom');
const closeButton = document.getElementById('close');

enlargeButton.addEventListener('click', () => diagramDialog.showModal());
closeButton.addEventListener('click', () => diagramDialog.close());

diagramLink.addEventListener('click', (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }

  event.preventDefault();
  diagramDialog.showModal();
});

diagramDialog.addEventListener('click', (event) => {
  if (event.target === diagramDialog) {
    diagramDialog.close();
  }
});
