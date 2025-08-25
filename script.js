// Cart System
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  openCart();
}

function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "x";
    removeBtn.onclick = () => { cart.splice(index, 1); localStorage.setItem("cart", JSON.stringify(cart)); renderCart(); };
    li.appendChild(removeBtn);
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total;
}

function openCart() { document.getElementById("cartDrawer").classList.add("active"); }
function closeCart() { document.getElementById("cartDrawer").classList.remove("active"); }
document.getElementById("cartBtn").onclick = openCart;

// Account System (basic demo)
document.getElementById("signupForm").onsubmit = function(e) {
  e.preventDefault();
  let user = {
    name: document.getElementById("signupName").value,
    email: document.getElementById("signupEmail").value,
    password: document.getElementById("signupPassword").value
  };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Account Created! Please log in.");
};

document.getElementById("loginForm").onsubmit = function(e) {
  e.preventDefault();
  let user = JSON.parse(localStorage.getItem("user"));
  if (!user) return alert("No account found. Please sign up.");
  
  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;
  
  if (user.email === email && user.password === password) {
    alert(`Welcome back, ${user.name}!`);
  } else {
    alert("Invalid credentials.");
  }
};

// Initial render
renderCart();
// Account Modal Toggle
const accountLink = document.querySelector('a[href="#account"]');
const accountModal = document.querySelector('.account');
const closeBtn = document.querySelector('.account .close-btn');

// Open modal on click
accountLink.addEventListener("click", (e) => {
  e.preventDefault();
  accountModal.classList.add("active");
});

// Close modal
closeBtn.addEventListener("click", () => {
  accountModal.classList.remove("active");
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === accountModal) {
    accountModal.classList.remove("active");
  }
});
