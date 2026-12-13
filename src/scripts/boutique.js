import { getCart, setCart } from './cart.js';

const filters = [...document.querySelectorAll('[data-filtre]')];
const cards = document.querySelectorAll('[data-sections]');

function selectFilter(filter) {
  const selected = filters.find((button) => button.dataset.filtre === filter) ?? filters[0];
  filters.forEach((button) => {
    button.classList.toggle('actif', button === selected);
    button.setAttribute('aria-pressed', String(button === selected));
  });
  cards.forEach((card) => {
    const key = selected.dataset.filtre;
    card.hidden = key !== 'tout' && !card.dataset.sections.split(' ').includes(key);
  });
}

filters.forEach((button) => {
  button.addEventListener('click', () => selectFilter(button.dataset.filtre));
});
const readFilter = () => selectFilter(location.hash.slice(1));
readFilter();
window.addEventListener('hashchange', readFilter);

document.querySelectorAll('[data-add-product]').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('[data-sections]');
    const { addProduct: id, price, unit } = button.dataset;
    const items = getCart();
    const existing = items.find((item) => item.id === id);
    if (existing) {
      existing.qte += 1;
    } else {
      const nom = card.querySelector('h3').textContent.trim();
      const prix = Number(price);
      const tag = card.querySelector('.section-tag').textContent.trim();
      items.push({ id, nom, prix, tag, pu: `${prix} $ ${unit}`, qte: 1 });
    }
    setCart(items);
  });
});
