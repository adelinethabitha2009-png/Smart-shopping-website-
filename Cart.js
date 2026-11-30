
let cart = JSON.parse(localStorage.getItem("smartcart_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("smartcart_wishlist")) || [];
let couponApplied = false;

function saveData() {
  localStorage.setItem("smartcart_cart",JSON.stringify(cart));
  localStorage.setItem("smartcart_wishlist",JSON.stringify(wishlist));
}

function addToCart(id) {
  const item = cart.find(p => p.id === id);

  if(item) item.quantity++;
  else cart.push({...products.find(p => p.id === id),quantity:1});

  saveData();
  updateCart();
  alert("Product added to your cart!");
}

function changeQuantity(id,amount) {
  const item = cart.find(p => p.id === id);
  if(!item) return;

  item.quantity += amount;

  if(item.quantity <= 0)
    cart = cart.filter(p => p.id !== id);

  saveData();
  updateCart();
}

function updateCart() {
  let subtotal = cart.reduce((sum,p) => sum+p.price*p.quantity,0);
  let count = cart.reduce((sum,p) => sum+p.quantity,0);
  let discount = couponApplied ? Math.round(subtotal*0.10) : 0;

  document.getElementById("cartCount").textContent = count;
  document.getElementById("wishCount").textContent = wishlist.length;

  document.getElementById("cartItems").innerHTML =
    cart.map(p => `
      <div class="cart-product">
        <img src="${p.image}" alt="${p.name}">
        <div>
          <strong>${p.name}</strong>
          <p>₹${p.price}</p>
          <button onclick="changeQuantity(${p.id},-1)">−</button>
          ${p.quantity}
          <button onclick="changeQuantity(${p.id},1)">+</button>
        </div>
      </div>
    `).join("") || "<p>Your cart is empty.</p>";

  document.getElementById("subtotal").textContent = subtotal;
  document.getElementById("discount").textContent = discount;
  document.getElementById("total").textContent = subtotal-discount;
}

function toggleWishlist(id) {
  if(wishlist.includes(id))
    wishlist = wishlist.filter(x => x !== id);
  else wishlist.push(id);

  saveData();
  updateCart();
  alert("Wishlist updated!");
}

function showWishlist() {
  document.getElementById("wishItems").innerHTML =
    wishlist.map(id => {
      const p = products.find(x => x.id === id);
      return `
        <div class="cart-product">
          <img src="${p.image}" alt="${p.name}">
          <div>
            <strong>${p.name}</strong>
            <p>₹${p.price}</p>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="toggleWishlist(${p.id});showWishlist()">Remove</button>
          </div>
        </div>
      `;
    }).join("") || "<p>Your wishlist is empty.</p>";

  openPanel("wishPanel");
}

function showCart() {
  openPanel("cartPanel");
}

function openPanel(id) {
  closePanels();
  document.getElementById(id).classList.add("open");
  document.getElementById("overlay").classList.add("show");
}

function closePanels() {
  document.querySelectorAll(".side-panel").forEach(p => p.classList.remove("open"));
  document.getElementById("overlay").classList.remove("show");
}

function applyCoupon() {
  const code = document.getElementById("coupon").value.trim().toUpperCase();

  if(code === "SMART10") {
    couponApplied = true;
    updateCart();
    alert("10% discount applied!");
  } else {
    alert("Invalid coupon code.");
  }
}

function goCheckout() {
  if(cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  localStorage.setItem("smartcart_checkout",JSON.stringify(cart));
  window.location.href = "pages/checkout.html";
}

updateCart();
  
