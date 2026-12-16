

const cart = [];

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.dataset.name;
      const price = Number(btn.dataset.price);
      cart.push({ item, price });

      document.getElementById("cartCount").textContent = cart.length;
     document.getElementById("cartToastBody").textContent = `${item} added to cart!`;
      bootstrap.Toast.getOrCreateInstance(document.getElementById("cartToast")).show();
      updateCartModal();
    });
  });

  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit",(e) => {
      e.preventDefault();
      form.classList.add("was-validated");
    });
  }
});

function updateCartModal(){
  const list = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  if (!list || !totalEl) return;

  if (cart.length === 0) {
    list.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
    totalEl.textContent = "0.00";
    return;
  }

  let total = 0;
  list.innerHTML = cart.map((entry) => {
    total += entry.price;
    return `<li class="list-group-item d-flex justify-content-between"><span>${entry.item}</span><span>RM ${entry.price.toFixed(2)}</span></li>`;
  }).join("");

  totalEl.textContent = total.toFixed(2);
}
