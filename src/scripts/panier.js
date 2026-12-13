import { getCart, setCart } from './cart.js';

const lines = document.getElementById('lignes');
const summary = document.getElementById('recap');
const empty = document.getElementById('panier-vide');
const subtotal = document.getElementById('sous-total');
const total = document.getElementById('total');
const template = document.getElementById('ligne-produit');
const money = new Intl.NumberFormat('fr-CA', {
  style: 'currency', currency: 'CAD', maximumFractionDigits: 0,
});

function render() {
  const items = getCart();
  const amount = items.reduce((sum, item) => sum + item.prix * item.qte, 0);
  subtotal.textContent = money.format(amount);
  total.textContent = subtotal.textContent;
  summary.hidden = items.length === 0;
  empty.hidden = items.length > 0;
  lines.replaceChildren(...items.map((item) => {
    const fragment = template.content.cloneNode(true);
    fragment.querySelector('.ligne').dataset.product = item.id;
    fragment.querySelector('.section-tag').textContent = item.tag;
    fragment.querySelector('h3').textContent = item.nom;
    fragment.querySelector('.pu').textContent = item.pu;
    fragment.querySelector('.qval').textContent = item.qte;
    fragment.querySelector('.total-ligne').textContent = money.format(item.prix * item.qte);
    return fragment;
  }));
}

lines.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-change]');
  if (!button) return;
  const { change } = button.dataset;
  const { product } = button.closest('[data-product]').dataset;
  const items = getCart();
  const item = items.find(({ id }) => id === product);
  if (!item) return;
  item.qte = change === 'remove' ? 0 : item.qte + Number(change);
  setCart(items.filter(({ qte }) => qte > 0));
  render();
  const row = [...lines.children].find(({ dataset }) => dataset.product === product);
  const nextControl = row?.querySelector(`[data-change="${change}"]`) ?? lines.querySelector('button') ?? empty.querySelector('a');
  nextControl.focus();
});

render();
window.addEventListener('pageshow', render);
window.addEventListener('storage', render);
