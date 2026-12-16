document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartCountEl = document.getElementById("cartCount");
  const cartItemsEl = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function renderCart() {
    if (cartCountEl) {
      cartCountEl.textContent = cart.length;
    }

    if (!cartItemsEl || !cartTotalEl) return;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<li class="list-group-item text-muted">Your cart is empty.</li>';
      cartTotalEl.textContent = "0.00";
      return;
    }

    let total = 0;
    cartItemsEl.innerHTML = "";

    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><strong>RM ${item.price.toFixed(2)}</strong>`;
      cartItemsEl.appendChild(li);
    });

    cartTotalEl.textContent = total.toFixed(2);
  }

  document.querySelectorAll(".add-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price) || 0;
      cart.push({ name, price });
      renderCart();

      if (toastEl && toastBodyEl && typeof bootstrap !== "undefined" && bootstrap.Toast) {
        toastBodyEl.textContent = `${name} added to cart (RM ${price.toFixed(2)}).`;
        bootstrap.Toast.getOrCreateInstance(toastEl).show();
      }
    });
  });

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactForm.classList.add("was-validated");
    });
  }
});
