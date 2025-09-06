// Sample products (like Amazon categories)
const products = [
  { id: 1, name: "iPhone 15 Pro", price: 999, img: "https://m.media-amazon.com/images/I/41me-QfWqRL._SY300_SX300_QL70_FMwebp_.jpg" },
  { id: 2, name: "Samsung Galaxy S24", price: 899, img: "https://m.media-amazon.com/images/I/717Q2swzhBL._SL1500_.jpg" },
  { id: 3, name: "MacBook Air M3", price: 1299, img: "https://m.media-amazon.com/images/I/711xdPNfEhL._AC_UY327_FMwebp_QL65_.jpg" },
  { id: 4, name: "Sony WH-1000XM5", price: 399, img: "https://www.sony.co.in/image/6145c1d32e6ac8e63a46c912dc33c5bb?fmt=pjpeg&wid=165&bgcolor=FFFFFF&bgc=FFFFFF" },
  { id: 5, name: "Canon EOS R8 Camera", price: 1599, img: "https://m.media-amazon.com/images/I/41+Lkib0EbL._SY300_SX300_QL70_FMwebp_.jpg" },
  { id: 6, name: "Logitech MX Master 3S", price: 99, img: "https://m.media-amazon.com/images/I/61ni3t1ryQL._SY450_.jpg" },
  { id: 7, name: "Dell XPS 15 Laptop", price: 1499, img: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/xps-15-9530/media-gallery/touch-black/notebook-xps-15-9530-t-black-gallery-1.psd?fmt=png-alpha&pscan=auto&scl=1&hei=402&wid=654&qlt=100,1&resMode=sharp2&size=654,402&chrss=full" },
  { id: 8, name: "Amazon Echo Dot", price: 49, img: "https://rukminim2.flixcart.com/image/312/312/xif0q/speaker/smart-speaker/a/6/l/b09b917z8d-alexa-original-imah4wy9zzezh5pv.jpeg?q=70&crop=false" },
  { id: 9, name: "Apple Watch Series 9", price: 399, img: "https://cdsassets.apple.com/live/I2F2FLC5/images/apple-watch-series9.240x240.png" },
  { id: 10, name: "PlayStation 5 Console", price: 499, img: "https://m.media-amazon.com/images/I/41c+1Roq2aL._UF894,1000_QL80_.jpg" }
];

let cart = [];

// DOM Elements
const productList = document.getElementById("product-list");
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");
const checkoutBtn = document.getElementById("checkout-btn");

// Load products dynamically
function loadProducts() {
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>Price: $${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productList.appendChild(div);
  });
}

// Add product to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const item = cart.find(i => i.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
}

// Update cart UI
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    const div = document.createElement("div");
    div.innerHTML = `
      ${item.name} - $${item.price} × ${item.qty}
      <button onclick="removeFromCart(${item.id})">❌</button>
    `;
    cartItems.appendChild(div);
  });

  cartTotal.textContent = total.toFixed(2);
  cartCount.textContent = cart.reduce((sum, i) => sum + i.qty, 0);
}

// Remove product from cart
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// Checkout button
checkoutBtn.addEventListener("click", () => {
  alert("Checkout complete! (Demo only)");
  cart = [];
  updateCart();
  cartModal.classList.add("hidden");
});

// Open & Close cart modal
cartBtn.addEventListener("click", () => cartModal.classList.remove("hidden"));
closeCart.addEventListener("click", () => cartModal.classList.add("hidden"));

// Init
loadProducts();
updateCart();
