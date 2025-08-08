const menu = [
  {
    name: "Espresso",
    price: 150,
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Cappuccino",
    price: 220,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Blueberry Muffin",
    price: 130,
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80"
  },
];

let cart = [];

function displayMenu() {
  const container = document.getElementById("menu-container");
  menu.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "menu-item";
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>₨${item.price}</p>
      <button onclick="addToCart(${index})">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

function addToCart(index) {
  cart.push(menu[index]);
  updateCartCount();
}

function updateCartCount() {
  document.getElementById('cart-count').textContent = `🛒 Cart (${cart.length})`;
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  let total = cart.reduce((acc, item) => acc + item.price, 0);
  alert(`Order placed!\nItems: ${cart.length}\nTotal: ₨${total}`);
  cart = [];
  updateCartCount();
}

window.onload = displayMenu;
