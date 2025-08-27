// cart logic
let cart = {};

    function toggleCart() {
      document.getElementById("cart").classList.toggle("open");
    }

    function addToCart(name, price) {
      if (cart[name]) {
        cart[name].quantity++;
      } else {
        cart[name] = { price: price, quantity: 1 };
      }
      renderCart();
    }

    function changeQuantity(name, delta) {
      cart[name].quantity += delta;
      if (cart[name].quantity <= 0) {
        delete cart[name];
      }
      renderCart();
    }
    

    function renderCart() {
      const cartItems = document.getElementById("cart-items");
      cartItems.innerHTML = "";
      let total = 0;
      let itemCount = 0;

      for (let name in cart) {
        const item = cart[name];
        total += item.price * item.quantity;
        itemCount += item.quantity;

        cartItems.innerHTML += `
          <div class="cart-item">
            <span>${name}</span>
            <div class="quantity">
              <button onclick="changeQuantity('${name}', -1)">-</button>
              <span>${item.quantity}</span>
              <button onclick="changeQuantity('${name}', 1)">+</button>
            </div>
            <span>₹${item.price * item.quantity}</span>
          </div>
        `;
      }

      document.getElementById("cart-total").innerText = total;
      document.getElementById("cart-count").innerText = itemCount;
    }

// timer
const endDate = new Date();
endDate.setDate(endDate.getDate() + 5);

function updateTimer() {
  const now = new Date();
  const diff = endDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.querySelector(".offer-days").textContent = days;
  document.querySelector(".offer-hours").textContent = hours;
  document.querySelector(".offer-mins").textContent = mins;
  document.querySelector(".offer-secs").textContent = secs;
}
setInterval(updateTimer, 1000);