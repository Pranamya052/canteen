const ADMIN_PASSWORD = "canteen123";

let menu = JSON.parse(localStorage.getItem("menu")) || [
  { name: "Samosa", price: 15, orders: 0 },
  { name: "Veg Puff", price: 25, orders: 0 },
  { name: "Cold Drink", price: 30, orders: 0 }
];

function saveMenu() {
  localStorage.setItem("menu", JSON.stringify(menu));
}

/* STUDENT */
function loadMenu() {
  const menuDiv = document.getElementById("menu");
  menuDiv.innerHTML = "";

  menu.forEach((item, i) => {
    menuDiv.innerHTML += `
      <div class="menu-item">
        <div><b>${item.name}</b><br>₹${item.price}</div>
        <input type="number" min="0" value="0" onchange="calculateTotal()">
      </div>`;
  });
}

function calculateTotal() {
  let total = 0;
  document.querySelectorAll(".menu-item input").forEach((input, i) => {
    total += input.value * menu[i].price;
  });
  document.getElementById("total").innerText = total;
}

function placeOrder() {
  document.querySelectorAll(".menu-item input").forEach((input, i) => {
    menu[i].orders += Number(input.value);
    input.value = 0;
  });

  saveMenu();
  calculateTotal();
  loadAdminMenu();
  alert("Order placed successfully!");
}

/* ADMIN */
function adminLogin() {
  if (document.getElementById("adminPass").value === ADMIN_PASSWORD) {
    document.getElementById("adminLogin").style.display = "none";
    document.getElementById("adminPanel").style.display = "block";
    loadAdminMenu();
  } else {
    alert("Wrong password");
  }
}

function addItem() {
  const name = document.getElementById("itemName").value.trim();
  const price = document.getElementById("itemPrice").value;

  if (!name || !price) return alert("Enter item details");

  menu.push({ name, price: Number(price), orders: 0 });
  saveMenu();
  loadMenu();
  loadAdminMenu();

  document.getElementById("itemName").value = "";
  document.getElementById("itemPrice").value = "";
}

function removeItem(index) {
  menu.splice(index, 1);
  saveMenu();
  loadMenu();
  loadAdminMenu();
}

function loadAdminMenu() {
  const list = document.getElementById("adminMenu");
  list.innerHTML = "";

  menu.forEach((item, index) => {
    list.innerHTML += `
      <li class="admin-item">
        ${item.name} - ₹${item.price} | Orders: ${item.orders}
        <button onclick="removeItem(${index})">Remove</button>
      </li>`;
  });
}

/* PWA */
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

loadMenu();
loadAdminMenu();