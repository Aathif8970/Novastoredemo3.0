// COMMON CODE - used on every page

// Get saved cart
let cart = JSON.parse(localStorage.getItem("novaCartLKR"));

if (cart == null) {
    cart = [];
}

// Get HTML element
function get(id) {
    return document.getElementById(id);
}

// Display price
function money(price) {
    return "Rs. " + price.toFixed(2);
}

// Protect product text
function safe(text) {
    text = String(text);
    text = text.replaceAll("&", "&amp;");
    text = text.replaceAll("<", "&lt;");
    text = text.replaceAll(">", "&gt;");
    text = text.replaceAll('"', "&quot;");
    text = text.replaceAll("'", "&#39;");
    return text;
}

// Save shopping cart
function saveCart() {
    localStorage.setItem("novaCartLKR", JSON.stringify(cart));

    let count = 0;

    for (let i = 0; i < cart.length; i++) {
        count = count + cart[i].quantity;
    }

    get("cart-count").textContent = count;
}

// Calculate total price
function getTotal() {
    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total = total + cart[i].price * cart[i].quantity;
    }

    return total;
}

saveCart();

// Christmas Snow Effect  Coming 

function createSnowflake() {
    let snow = document.createElement("div");

    snow.className = "snowflake";
    snow.innerHTML = "❄";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = Math.random() * 15 + 10 + "px";
    snow.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(snow);

    setTimeout(function () {
        snow.remove();
    }, 6000);
}

setInterval(createSnowflake, 200);

// MOBILE NAVIGATION MENU
function toggleMenu() {
    let menu = document.getElementById("navigation");
    let button = document.getElementById("menu-button");

    menu.classList.toggle("open");

    if (menu.classList.contains("open")) {
        button.textContent = "✕";
        button.setAttribute("aria-expanded", "true");
        button.setAttribute("aria-label", "Close navigation");
    } else {
        button.textContent = "☰";
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation");
    }
}
