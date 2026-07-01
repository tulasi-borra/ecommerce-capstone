const app = document.getElementById("app");

/* HOME PAGE */
function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <h2>Welcome to ShopSmart</h2>
      <p>Your one-stop shop for gadgets</p>
      <a href="#/products" class="btn">Shop Now</a>
    </section>
  `;
}

/* PRODUCTS PAGE */
function renderProducts() {
  app.innerHTML = `
    <h2>Products</h2>
    <div class="grid">
      ${PRODUCTS.map(p => `
        <div class="card">
          <img src="${p.image}" />
          <h3>${p.name}</h3>
          <p>₹${p.price}</p>
          <button onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      `).join("")}
    </div>
  `;
}

/* CART PAGE */
function renderCart() {
  const cart = getCart();
  const items = PRODUCTS.filter(p => cart.includes(p.id));

  app.innerHTML = `
    <h2>Your Cart</h2>
    ${items.length === 0 ? "<p>Cart is empty</p>" : `
      <ul>
        ${items.map(i => `<li>${i.name} - ₹${i.price}</li>`).join("")}
      </ul>
    `}
  `;
}