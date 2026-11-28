const details = {
  structure: { index: '01 / THE FRAME', title: 'Structure', description: 'The framework gives a building its strength and shape. Thoughtful coordination keeps the structure aligned with the spaces it supports.', count: '01 — 03', symbol: '⌗' },
  facade: { index: '02 / THE ENVELOPE', title: 'Façade', description: 'The exterior brings together material, light and shade. Its details give the building character while responding to its surroundings.', count: '02 — 03', symbol: '▥' },
  interiors: { index: '03 / THE EXPERIENCE', title: 'Interiors', description: 'Inside, the finishing touches shape how a place feels and functions—from circulation and surfaces to the details people encounter every day.', count: '03 — 03', symbol: '⌑' }
};
const detailButtons = [...document.querySelectorAll('[data-detail]')];
detailButtons.forEach(button => button.addEventListener('click', () => {
  const key = button.dataset.detail;
  const detail = details[key];
  if (!detail) return;
  document.querySelector('#detail-index').textContent = detail.index;
  document.querySelector('#detail-title').textContent = detail.title;
  document.querySelector('#detail-description').textContent = detail.description;
  document.querySelector('#detail-count').textContent = detail.count;
  document.querySelector('.detail-symbol').textContent = detail.symbol;
  detailButtons.forEach(item => {
    const selected = item.dataset.detail === key;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
}));
