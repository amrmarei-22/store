// js/store.js  (Pure JS)
document.addEventListener("DOMContentLoaded", function () {
  // العناصر
  const toggler = document.querySelector(".navbar-toggler");
  const togglerIcon = toggler ? toggler.querySelector("span") : null; // <span class="bi bi-list">
  const navMenu = document.getElementById("navMenu"); // collapse element
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  // --- Smooth scroll for anchor links (works even without jQuery) ---
  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 70; // height of fixed navbar
          const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
          window.scrollTo({ top, behavior: "smooth" });
        }
      }

      // Close bootstrap collapse if open
      if (navMenu && navMenu.classList.contains("show")) {
        // get or create Collapse instance and hide
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navMenu);
        bsCollapse.hide();
      }
      // icon will be reset by collapse hidden event below
    });
  });

  // --- Toggle icon when menu opens/closes using bootstrap events ---
  if (navMenu && togglerIcon) {
    navMenu.addEventListener("shown.bs.collapse", function () {
      togglerIcon.classList.remove("bi-list");
      togglerIcon.classList.add("bi-x-lg");
    });

    navMenu.addEventListener("hidden.bs.collapse", function () {
      togglerIcon.classList.remove("bi-x-lg");
      togglerIcon.classList.add("bi-list");
    });
  }

  // --- Optional: Immediately reflect click (if you want instant feedback) ---
  // (Not necessary because shown/hidden events update icon, but nice UX on slow devices)
  if (toggler && togglerIcon) {
    toggler.addEventListener("click", function () {
      // If collapse currently shown, next state will be hidden (toggle), so we invert expectation:
      const willShow = !(navMenu && navMenu.classList.contains("show")); // true if it will be shown
      if (willShow) {
        togglerIcon.classList.remove("bi-list");
        togglerIcon.classList.add("bi-x-lg");
      } else {
        togglerIcon.classList.remove("bi-x-lg");
        togglerIcon.classList.add("bi-list");
      }
    });
  }

  // --- Init AOS if present ---
  if (window.AOS) {
    AOS.init({ duration: 900, easing: "ease-in-out", once: true });
  }

  // --- Footer year ---
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

let cart = [];

// زرار إضافة للكارْت
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", function () {
    let name = this.dataset.name;
    let price = parseFloat(this.dataset.price);

    cart.push({ name, price });
    updateCart();
    
    let alertBox = document.getElementById("added-alert");
    alertBox.style.display="flex";
    setTimeout(() => {
      alertBox.style.display="none";
    }, 2000);
  });
});

// تحديث الكارت في الـCheckout
function updateCart() {
  let cartItems = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      ${item.name} - $${item.price}
      <button class="btn btn-sm btn-danger remove-item" data-index="${index}">X</button>
    `;
    cartItems.appendChild(li);
  });

  cartTotal.textContent = total.toFixed(2);

  // حذف منتج من الكارت
  document.querySelectorAll(".remove-item").forEach(btn => {
    btn.addEventListener("click", function () {
      let index = this.dataset.index;
      cart.splice(index, 1);
      updateCart();
    });
  });
}

// زرار الدفع (بس شكلي)
document.getElementById("checkout-btn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("Redirecting to payment page (demo)...");
  // هنا ممكن توديه لصفحة وهمية checkout.html
});