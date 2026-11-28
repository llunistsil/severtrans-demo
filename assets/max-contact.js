const contactDialog = document.getElementById('max-dialog');
const statusLine = document.getElementById('copy-status');

document.querySelectorAll('[data-max]').forEach(link => {
  link.addEventListener('click', event => {
    if (!contactDialog.showModal) return;
    event.preventDefault();
    statusLine.textContent = '';
    contactDialog.showModal();
  });
});

document.getElementById('copy-number').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('+79319646231');
    statusLine.textContent = 'Номер скопирован';
  } catch {
    statusLine.textContent = 'Выделите номер выше и скопируйте его.';
  }
});
