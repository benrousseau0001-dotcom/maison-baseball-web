const key = 'hr-panier';
let fallback = [];

export function getCart() {
  try {
    const items = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(items) ? items.filter((item) =>
      item && typeof item.id === 'string' && typeof item.nom === 'string' &&
      typeof item.tag === 'string' && typeof item.pu === 'string' &&
      Number.isFinite(item.prix) && item.prix >= 0 &&
      Number.isSafeInteger(item.qte) && item.qte > 0
    ) : [];
  } catch {
    return fallback;
  }
}

export function setCart(items) {
  fallback = items;
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Keep the cart usable until navigation if storage is unavailable.
  }
  renderCartCount();
}

export function renderCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.qte, 0);
  const link = document.getElementById('panier-lien');
  if (link) link.textContent = `Panier (${count})`;
}
