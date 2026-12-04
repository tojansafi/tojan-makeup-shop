const products = [
  { id: 1, name: "ماسكارا", english: "Mascara", price: 7.00, art: "mascara" },
  { id: 2, name: "ليب كومبو", english: "Lip Combo", price: 1.50, art: "lip" },
  { id: 3, name: "روج", english: "Lipstick", price: 3.50, art: "lipstick" },
  { id: 4, name: "كونسيلر", english: "Concealer", price: 4.00, art: "concealer" },
  { id: 5, name: "ملمع شفاه", english: "Lip Gloss", price: 2.50, art: "gloss" },
  { id: 6, name: "بلاشر", english: "Blush", price: 3.00, art: "blush" }
];

const cart = [];
const grid = document.getElementById("productGrid");
const cartPanel = document.getElementById("cartPanel");

function artwork(type) {
  const shapes = {
    mascara: `<rect x="91" y="82" width="58" height="112" rx="17" fill="#70513f"/><rect x="101" y="20" width="38" height="75" rx="10" fill="#b88b61"/><path d="M108 20V7 M120 20V5 M132 20V8" stroke="#70513f" stroke-width="6" stroke-linecap="round"/>`,
    lip: `<rect x="83" y="80" width="74" height="110" rx="16" fill="#70513f"/><rect x="88" y="22" width="64" height="66" rx="14" fill="#c96f83"/><rect x="35" y="116" width="35" height="74" rx="12" fill="#dc8e96"/><rect x="170" y="105" width="35" height="85" rx="12" fill="#b88b61"/>`,
    lipstick: `<rect x="75" y="110" width="90" height="85" rx="15" fill="#70513f"/><rect x="86" y="65" width="68" height="58" rx="9" fill="#b88b61"/><path d="M88 65L101 12Q120 0 139 12L153 65Z" fill="#c96f83"/>`,
    concealer: `<rect x="82" y="48" width="76" height="145" rx="18" fill="#e8c79e"/><rect x="76" y="22" width="88" height="48" rx="15" fill="#b88b61"/><rect x="98" y="105" width="44" height="35" rx="8" fill="#f6dfbd"/>`,
    gloss: `<rect x="87" y="65" width="66" height="130" rx="17" fill="#e8c79e"/><rect x="83" y="30" width="74" height="45" rx="12" fill="#70513f"/><path d="M111 85V165" stroke="#fff4e5" stroke-width="8" stroke-linecap="round" opacity=".7"/>`,
    blush: `<rect x="55" y="65" width="130" height="125" rx="28" fill="#c96f83"/><circle cx="120" cy="127" r="43" fill="#e9a3a3"/><path d="M92 45H148" stroke="#b88b61" stroke-width="12" stroke-linecap="round"/>`
  };
  return `<svg viewBox="0 0 240 210" role="img" aria-label="رسم توضيحي للمنتج">${shapes[type] || shapes.lip}</svg>`;
}

function renderProducts() {
  grid.innerHTML = products.map(p => `
    <article class="product-card">
      <div class="product-art">${artwork(p.art)}</div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p class="english">${p.english}</p>
        <div class="product-bottom">
          <button class="add-button" type="button" data-add="${p.id}">أضيفي للسلة</button>
          <span class="price">${p.price.toFixed(2)} JD</span>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  document.getElementById("cartCount").textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  const items = document.getElementById("cartItems");
  if (!cart.length) {
    items.textContent = "السلة فارغة حالياً";
  } else {
    items.innerHTML = cart.map(item => `
      <div class="cart-row">
        <span>${item.name} × ${item.qty}</span>
        <span>${(item.price * item.qty).toFixed(2)} JD</span>
        <button type="button" data-remove="${item.id}">حذف</button>
      </div>
    `).join("");
  }
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById("cartTotal").textContent = `${total.toFixed(2)} JD`;
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const product = products.find(p => p.id === Number(button.dataset.add));
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.qty += 1;
  else cart.push({ ...product, qty: 1 });
  renderCart();
  button.textContent = "تمت الإضافة ✓";
  setTimeout(() => button.textContent = "أضيفي للسلة", 900);
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  const index = cart.findIndex(item => item.id === Number(button.dataset.remove));
  if (index >= 0) cart.splice(index, 1);
  renderCart();
});

document.getElementById("cartToggle").addEventListener("click", () => {
  cartPanel.hidden = !cartPanel.hidden;
});
document.getElementById("closeCart").addEventListener("click", () => {
  cartPanel.hidden = true;
});

renderProducts();
renderCart();
