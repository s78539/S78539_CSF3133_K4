// ===== Cart data =====
const cart = [];                                   // each item: {name, price}
const countEl = document.getElementById("cartCount");
const listEl = document.getElementById("cartList");
const totalEl = document.getElementById("cartTotal");
const toastMsg = document.getElementById("toastMsg");
const toast = new bootstrap.Toast(document.getElementById("cartToast"), { delay: 2000 });

// ===== Add to Cart buttons: update badge and show toast =====
document.querySelectorAll(".add-to-cart").forEach(function (btn) {
  btn.addEventListener("click", function () {
    cart.push({ name: btn.dataset.name, price: parseFloat(btn.dataset.price) });
    countEl.textContent = cart.length;             // cart counter badge
    toastMsg.textContent = btn.dataset.name + " added to cart";
    toast.show();                                  // toast confirms each item
  });
});

// ===== Cart modal: list items and total each time it opens =====
document.getElementById("cartModal").addEventListener("show.bs.modal", function () {
  listEl.innerHTML = "";
  let total = 0;
  if (cart.length === 0) {
    const empty = document.createElement("li");
    empty.className = "list-group-item";
    empty.textContent = "Your cart is empty.";
    listEl.appendChild(empty);
  }
  cart.forEach(function (item) {
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between";
    li.textContent = item.name;
    const price = document.createElement("span");
    price.textContent = "RM " + item.price.toFixed(2);
    li.appendChild(price);
    listEl.appendChild(li);
    total += item.price;
  });
  totalEl.textContent = "RM " + total.toFixed(2);
});
