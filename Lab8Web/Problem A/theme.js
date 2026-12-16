// 1. Footer year: set automatically
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Close the mobile menu after tapping a link
const menu = document.getElementById("menu");
document.querySelectorAll("#menu .nav-link").forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// 3. Highlight the nav link of the section on screen
const sections = document.querySelectorAll("header[id], section[id]");
const links = document.querySelectorAll("#menu .nav-link");
window.addEventListener("scroll", function () {
  let current = "home";
  sections.forEach(function (sec) {
    if (window.scrollY >= sec.offsetTop - 120) { current = sec.id; }
  });
  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

// 4. Booking form validation and success message
const form = document.getElementById("bookingForm");
const success = document.getElementById("successAlert");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  if (form.checkValidity()) {
    success.classList.remove("d-none");        // show success alert
    form.reset();
    form.classList.remove("was-validated");
  } else {
    success.classList.add("d-none");
    form.classList.add("was-validated");       // show invalid-feedback messages
  }
});
