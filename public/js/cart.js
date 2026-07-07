// Simple cart stored in localStorage as an array of item ids.
// No accounts/sessions in this project, so the cart lives in the browser only.

function getCart() {
  const raw = localStorage.getItem("cart");
  return raw ? JSON.parse(raw) : [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(itemId) {
  const cart = getCart();
  if (!cart.includes(itemId)) {
    cart.push(itemId);
    saveCart(cart);
  }
  updateCartCount();
  alert("Added to cart!");
}

function buyNow(itemId) {
  addToCart(itemId);
  window.location.href = "/cart";
}

function removeFromCart(itemId) {
  const cart = getCart().filter((id) => id !== itemId);
  saveCart(cart);
  loadCartPage();
}

function updateCartCount() {
  const el = document.getElementById("cart-count");
  if (!el) return;
  const count = getCart().length;
  el.textContent = count > 0 ? `(${count})` : "";
}

// Runs only on the /cart page — fetches details for each id in the cart
// and renders the cart list + wires up checkout.
async function loadCartPage() {
  const cartList = document.getElementById("cart-list");
  const cartContent = document.getElementById("cart-content");
  const emptyMessage = document.getElementById("cart-empty-message");
  if (!cartList) return; // not on the cart page

  const cart = getCart();

  if (cart.length === 0) {
    cartContent.style.display = "none";
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";
  cartContent.style.display = "grid";

  const items = await Promise.all(
    cart.map((id) =>
      fetch(`/api/items/${id}`)
        .then((res) => (res.ok ? res.json() : null))
        .catch(() => null)
    )
  );

  const validItems = items.filter(Boolean);
  cartList.innerHTML = "";

  validItems.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <img src="${item.imageUrl}" alt="${item.title}" />
      <div class="cart-row-info">
        <p class="cart-row-title">${item.title}</p>
        <p class="meta">${item.category} · ${item.condition}</p>
      </div>
      <p class="cart-row-price">$${item.price}</p>
      <button class="btn btn-danger-outline" onclick="removeFromCart('${item.id}')">Remove</button>
    `;
    cartList.appendChild(row);
  });

  const total = validItems.reduce((sum, item) => sum + item.price, 0);
  document.getElementById("cart-total").textContent = `$${total}`;

  const form = document.getElementById("checkout-form");
  form.onsubmit = async (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("checkout-error");
    errorEl.style.display = "none";

    const formData = new FormData(form);
    const payload = {
      buyerName: formData.get("buyerName"),
      buyerEmail: formData.get("buyerEmail"),
      shippingAddress: formData.get("shippingAddress"),
      paymentMethod: formData.get("paymentMethod"),
      itemIds: validItems.map((item) => item.id)
    };

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (!res.ok) {
        errorEl.textContent = data.error || "Something went wrong.";
        errorEl.style.display = "block";
        return;
      }

      saveCart([]); // clear cart on success
      updateCartCount();
      cartContent.style.display = "none";

      const confirmation = document.getElementById("order-confirmation");
      confirmation.style.display = "block";
      confirmation.innerHTML = `
        <h2>Order confirmed 🎉</h2>
        <p>Thanks, ${data.buyerName}! Your order totaling $${data.totalAmount} has been placed.</p>
        <ul>
          ${data.items.map((line) => `<li>${line.title} — $${line.priceAtPurchase}</li>`).join("")}
        </ul>
        <a href="/" class="btn btn-primary">Keep browsing</a>
      `;
    } catch (err) {
      errorEl.textContent = "Could not reach the server. Please try again.";
      errorEl.style.display = "block";
    }
  };
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  loadCartPage();
});
