function router() {
  const path = location.hash || "#/";

  if (path === "#/") {
    renderHome();
  } 
  else if (path === "#/products") {
    renderProducts();
  } 
  else if (path === "#/cart") {
    renderCart();
  }
}

window.addEventListener("hashchange", router);
window.addEventListener("load", router);