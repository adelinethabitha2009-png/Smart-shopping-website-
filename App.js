
let selectedCategory = "All";

function displayProducts() {
  const search = document.getElementById("search").value.toLowerCase();
  const sort = document.getElementById("sort").value;

  let filtered = products.filter(p =>
    p.name.toLowerCase().includes(search) &&
    (selectedCategory === "All" || p.category === selectedCategory)
  );

  if(sort === "low") filtered.sort((a,b) => a.price-b.price);
  if(sort === "high") filtered.sort((a,b) => b.price-a.price);
  if(sort === "rating") filtered.sort((a,b) => b.rating-a.rating);

  document.getElementById("productGrid").innerHTML =
    filtered.map(p => `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <p>${p.category}</p>
        <h3>${p.name}</h3>
        <p>⭐ ${p.rating} / 5</p>
        <div class="product-price">₹${p.price.toLocaleString("en-IN")}</div>
        <div class="card-actions">
          <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
          <button class="wish-btn" onclick="toggleWishlist(${p.id})">♡</button>
        </div>
      </div>
    `).join("") || "<p>No products found.</p>";
}

function filterCategory(category) {
  selectedCategory = category;

  document.querySelectorAll(".category-list button").forEach(btn => {
    btn.classList.toggle("active",
      btn.textContent.trim() === category ||
      (category === "All" && btn.textContent.trim() === "All Products")
    );
  });

  displayProducts();
}

function subscribe(event) {
  event.preventDefault();
  alert("Thank you for subscribing to SmartCart!");
  event.target.reset();
}

document.getElementById("search").addEventListener("input", displayProducts);
document.getElementById("sort").addEventListener("change", displayProducts);

displayProducts();
