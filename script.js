/* Our Book Fair - script.js
   Every page loads this file. Each setup function first checks that its
   elements exist on the page, so nothing breaks on the other pages. */

/* ---------- data ---------- */
let books = [
  { id: 1, title: "Nights in the Old City", author: "Nour Hassan", category: "Novels", price: 150, featured: true },
  { id: 2, title: "The Last Letter", author: "Salma Fathy", category: "Novels", price: 130 },
  { id: 3, title: "Space Explained", author: "Omar Reda", category: "Science", price: 180, featured: true },
  { id: 4, title: "How Plants Live", author: "Mona Saleh", category: "Science", price: 140 },
  { id: 5, title: "The Little Fox", author: "Laila Samir", category: "Children's", price: 80, featured: true },
  { id: 6, title: "Colors and Shapes", author: "Hana Mostafa", category: "Children's", price: 70 },
  { id: 7, title: "Math Practice Book", author: "Edu Team", category: "School books", price: 95, featured: true },
  { id: 8, title: "English Grammar Made Easy", author: "Sara Kamal", category: "School books", price: 110 },
  { id: 9, title: "Desert Winds", author: "Youssef Adel", category: "Novels", price: 160 },
  { id: 10, title: "The Human Body", author: "Dina Farouk", category: "Science", price: 170 },
  { id: 11, title: "Zoo Alphabet", author: "Tarek Nabil", category: "Children's", price: 75 },
  { id: 12, title: "Physics for Secondary School", author: "Edu Team", category: "School books", price: 120 }
];

/* ---------- storage helpers ----------
   localStorage can throw (private mode in Safari, blocked cookies),
   so every read/write is wrapped in try/catch */
function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (err) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("Could not save " + key);
  }
}

function getCart() {
  return readStorage("cart", []);
}

function saveCart(cart) {
  writeStorage("cart", cart);
  updateCartCount();
}

function updateCartCount() {
  const counter = document.getElementById("cart-count");
  if (!counter) return;
  let count = 0;
  getCart().forEach(function (item) {
    count += item.quantity;
  });
  counter.textContent = count;
}

/* ---------- small helpers ---------- */
function escapeText(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function categoryClass(category) {
  if (category === "Novels") return "novels";
  if (category === "Science") return "science";
  if (category === "Children's") return "children";
  return "school";
}

function cartTotal(cart) {
  let total = 0;
  cart.forEach(function (item) {
    if (!item.requested) total += item.price * item.quantity;
  });
  return total;
}

/* ---------- books ---------- */
function addToCart(id) {
  const book = books.find(function (b) {
    return b.id === id;
  });
  if (!book) return;
  const cart = getCart();
  const existing = cart.find(function (item) {
    return item.id === id;
  });
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: book.id, title: book.title, price: book.price, quantity: 1, requested: false });
  }
  saveCart(cart);
}

function bookCard(book) {
  return (
    '<article class="card">' +
    '<div class="cover ' + categoryClass(book.category) + '" aria-hidden="true">' + escapeText(book.title) + "</div>" +
    '<div class="card-body">' +
    "<h3>" + escapeText(book.title) + "</h3>" +
    '<p class="author">' + escapeText(book.author) + "</p>" +
    '<p class="category">' + book.category + "</p>" +
    '<p class="price">' + book.price + " EGP</p>" +
    '<button type="button" class="btn" data-add="' + book.id + '" aria-label="Add ' + escapeText(book.title).replace(/"/g, "&quot;") + ' to cart">Add to Cart</button>' +
    "</div></article>"
  );
}

/* current state of the books page */
const bookView = { category: "All", search: "", sort: "default" };

function showBooks() {
  const grid = document.getElementById("book-grid");
  if (!grid) return;

  const text = bookView.search.trim().toLowerCase();
  let list = books.filter(function (b) {
    const inCategory = bookView.category === "All" || b.category === bookView.category;
    const matches = b.title.toLowerCase().includes(text) || b.author.toLowerCase().includes(text);
    return inCategory && matches;
  });

  if (bookView.sort === "price-low") {
    list.sort(function (a, b) { return a.price - b.price; });
  } else if (bookView.sort === "price-high") {
    list.sort(function (a, b) { return b.price - a.price; });
  } else if (bookView.sort === "title") {
    list.sort(function (a, b) { return a.title.localeCompare(b.title); });
  }

  if (list.length === 0) {
    grid.innerHTML = "<p>No books match your search.</p>";
  } else {
    grid.innerHTML = list.map(bookCard).join("");
  }
  document.getElementById("result-count").textContent = list.length + " of " + books.length + " books";
}

function setupBooksPage() {
  const box = document.getElementById("filters");
  if (!box) return;

  const names = ["All", "Novels", "Science", "Children's", "School books"];
  box.innerHTML = names
    .map(function (name, i) {
      return '<button type="button" data-filter="' + name + '"' + (i === 0 ? ' class="active"' : "") + ">" + name + "</button>";
    })
    .join("");

  box.addEventListener("click", function (e) {
    const name = e.target.dataset.filter;
    if (!name) return;
    box.querySelectorAll("button").forEach(function (b) {
      b.classList.remove("active");
    });
    e.target.classList.add("active");
    bookView.category = name;
    showBooks();
  });

  document.getElementById("search").addEventListener("input", function (e) {
    bookView.search = e.target.value;
    showBooks();
  });

  document.getElementById("sort").addEventListener("change", function (e) {
    bookView.sort = e.target.value;
    showBooks();
  });

  showBooks();
}

function showFeatured() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;
  grid.innerHTML = books
    .filter(function (b) {
      return b.featured;
    })
    .map(bookCard)
    .join("");
}

function setupAddButtons() {
  document.addEventListener("click", function (e) {
    const id = e.target.dataset.add;
    if (!id) return;
    addToCart(Number(id));
    const button = e.target;
    button.textContent = "Added";
    setTimeout(function () {
      button.textContent = "Add to Cart";
    }, 900);
  });
}

/* ---------- cart page ---------- */
function showCart() {
  const box = document.getElementById("cart-items");
  if (!box) return;
  const cart = getCart();
  const totalBox = document.getElementById("cart-total");
  const pending = document.getElementById("pending-note");

  if (cart.length === 0) {
    box.innerHTML = '<p>Your cart is empty. <a href="books.html">Browse the books</a> to add some.</p>';
    totalBox.textContent = "Total: 0 EGP";
    pending.classList.add("hidden");
    return;
  }

  box.innerHTML = cart
    .map(function (item, i) {
      let priceText = item.price + " EGP";
      if (item.requested) {
        priceText = "Requested book (" + escapeText(item.language) + ") - price will be confirmed by the fair";
      }
      return (
        '<div class="cart-item">' +
        "<div><h3>" + escapeText(item.title) + "</h3><p>" + priceText + "</p></div>" +
        '<div class="qty">' +
        '<button type="button" data-action="minus" data-index="' + i + '" aria-label="Decrease quantity">-</button>' +
        "<span>" + item.quantity + "</span>" +
        '<button type="button" data-action="plus" data-index="' + i + '" aria-label="Increase quantity">+</button>' +
        "</div>" +
        '<button type="button" class="remove" data-action="remove" data-index="' + i + '">Remove</button>' +
        "</div>"
      );
    })
    .join("");

  totalBox.textContent = "Total: " + cartTotal(cart) + " EGP";
  const hasRequested = cart.some(function (item) {
    return item.requested;
  });
  pending.classList.toggle("hidden", !hasRequested);
}

function setupCartPage() {
  const box = document.getElementById("cart-items");
  if (!box) return;
  showCart();

  /* remember the method if the user comes back from checkout */
  const saved = readStorage("method", "delivery");
  const radio = document.querySelector('input[name="method"][value="' + saved + '"]');
  if (radio) radio.checked = true;

  box.addEventListener("click", function (e) {
    const action = e.target.dataset.action;
    if (!action) return;
    const index = Number(e.target.dataset.index);
    const cart = getCart();
    if (!cart[index]) return;
    if (action === "plus") {
      cart[index].quantity++;
    } else if (action === "minus") {
      cart[index].quantity--;
      if (cart[index].quantity < 1) cart.splice(index, 1);
    } else if (action === "remove") {
      cart.splice(index, 1);
    }
    saveCart(cart);
    showCart();
  });

  document.getElementById("checkout-btn").addEventListener("click", function () {
    if (getCart().length === 0) {
      alert("Your cart is empty.");
      return;
    }
    const method = document.querySelector('input[name="method"]:checked').value;
    writeStorage("method", method);
    window.location.href = "checkout.html";
  });
}

/* ---------- checkout page ---------- */
function setupCheckoutPage() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  const cart = getCart();
  if (cart.length === 0) {
    window.location.href = "cart.html";
    return;
  }

  const method = readStorage("method", "delivery");
  const addressField = document.getElementById("address-field");
  const pickupField = document.getElementById("pickup-field");
  const summary = document.getElementById("summary");

  document.getElementById("method-text").textContent =
    method === "delivery" ? "Delivery to your address" : "Pick-up from the fair";

  if (method === "delivery") {
    pickupField.classList.add("hidden");
    form.elements["address"].required = true; // address is needed only for delivery
  } else {
    addressField.classList.add("hidden");
  }

  summary.innerHTML =
    cart
      .map(function (item) {
        const extra = item.requested ? " (price to be confirmed)" : "";
        return "<p>" + escapeText(item.title) + " x " + item.quantity + extra + "</p>";
      })
      .join("") + '<p class="total">Total: ' + cartTotal(cart) + " EGP</p>";

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!validateForm(form)) return;
    const result = await submitForm(form, "api/order.php", {
      name: form.elements["name"].value.trim(),
      phone: form.elements["phone"].value.trim(),
      method: method,
      address: form.elements["address"].value.trim(),
      pickupDay: form.elements["pickup-day"].value,
      items: cart
    });
    if (!result) return;
    writeStorage("lastOrder", result.order); // the server's copy (real total)
    saveCart([]);
    window.location.href = "confirmation.html?type=order";
  });
}

/* ---------- request page ---------- */
function setupRequestPage() {
  const form = document.getElementById("request-form");
  if (!form) return;

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!validateForm(form)) return;
    const request = {
      id: "request-" + Date.now(),
      title: form.elements["title"].value.trim(),
      author: form.elements["author"].value.trim(),
      language: form.elements["language"].value,
      category: form.elements["category"].value,
      notes: form.elements["notes"].value.trim(),
      quantity: Number(form.elements["quantity"].value),
      method: form.elements["method"].value,
      name: form.elements["name"].value.trim(),
      phone: form.elements["phone"].value.trim(),
      price: null,
      requested: true
    };
    // 1) PHP validates, saves to MySQL, then notifies n8n
    if (!(await submitForm(form, "api/request.php", request))) return;

    // 2) keep it in the cart like before
    const cart = getCart();
    cart.push(request);
    saveCart(cart);
    window.location.href = "confirmation.html?type=request";
  });
}

/* ---------- confirmation page ---------- */
function setupConfirmationPage() {
  const title = document.getElementById("confirm-title");
  if (!title) return;
  const type = new URLSearchParams(window.location.search).get("type");
  const message = document.getElementById("confirm-message");
  const number = document.getElementById("confirm-number");
  const details = document.getElementById("order-details");

  if (type === "request") {
    title.textContent = "Request received";
    message.textContent = "Thank you. We received your request and the fair will call you to confirm availability and price. The book is also in your cart: press Checkout there if you want to order it together with other books.";
    number.classList.add("hidden");
    return;
  }

  const order = readStorage("lastOrder", null);
  if (!order) {
    title.textContent = "No order found";
    message.textContent = "You have not placed an order yet.";
    number.classList.add("hidden");
    return;
  }

  title.textContent = "Order confirmed";
  message.textContent = "Thank you. You will pay in cash when you receive or pick up your books.";
  number.textContent = "Order number: " + order.number;

  const where = order.method === "delivery" ? "Delivery to " + escapeText(order.address) : "Pick-up on " + escapeText(order.pickupDay);
  details.innerHTML =
    "<p><strong>" + escapeText(order.name) + "</strong> - " + escapeText(order.phone) + "</p>" +
    "<p>" + where + "</p>" +
    order.items
      .map(function (item) {
        return "<p>" + escapeText(item.title) + " x " + item.quantity + "</p>";
      })
      .join("") +
    '<p class="total">Total: ' + order.total + " EGP</p>";
  details.classList.remove("hidden");
}

/* ---------- contact page ---------- */
function setupContactPage() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const success = document.getElementById("contact-success");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    success.classList.add("hidden");
    if (!validateForm(form)) return;
    const name = form.elements["name"].value.trim();
    const result = await submitForm(form, "api/contact.php", {
      name: name,
      email: form.elements["email"].value.trim(),
      message: form.elements["message"].value.trim()
    });
    if (!result) return;
    success.textContent = "Thank you, " + name + ". We received your message.";
    success.classList.remove("hidden");
    form.reset();
    form.querySelector('button[type="submit"]').disabled = false;
    form.querySelector('button[type="submit"]').textContent = "Send Message";
  });
}

/* ---------- navbar ---------- */
function setupMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");
  if (!toggle || !menu) return;

  function setOpen(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    setOpen(!menu.classList.contains("open"));
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });

  // highlight the page we are on
  const current = window.location.pathname.split("/").pop() || "index.html";
  menu.querySelectorAll("a").forEach(function (link) {
    if (link.getAttribute("href") === current) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });
}

document.addEventListener("DOMContentLoaded", async function () {
  await loadBooks(); // AJAX (XML) from the database
  setupMenu();
  updateCartCount();
  setupAddButtons();
  showFeatured();
  setupBooksPage();
  setupCartPage();
  setupCheckoutPage();
  setupRequestPage();
  setupConfirmationPage();
  setupContactPage();
});
