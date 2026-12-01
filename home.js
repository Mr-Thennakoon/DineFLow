const menuGrid = document.querySelector("#menu-grid");
const cards = [...document.querySelectorAll(".dish-card")];
const categoryButtons = [...document.querySelectorAll(".filter-chip")];
const searchInput = document.querySelector("#menu-search");
const modalSearch = document.querySelector("#modal-search");
const modalCategory = document.querySelector("#modal-category");
const emptyState = document.querySelector("#empty-state");
const toast = document.querySelector("#toast");
let cartCount = 0;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}

function applyFilters(category = "All", query = "") {
  const normalized = query.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = category === "All" || card.dataset.category === category;
    const matchesSearch = card.dataset.name.toLowerCase().includes(normalized);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });
  emptyState.hidden = visible !== 0;
  categoryButtons.forEach(button => button.classList.toggle("selected", button.dataset.category === category));
}

categoryButtons.forEach(button => {
  button.addEventListener("click", () => applyFilters(button.dataset.category, searchInput.value));
});

searchInput.addEventListener("input", () => {
  const selected = document.querySelector(".filter-chip.selected")?.dataset.category || "All";
  applyFilters(selected, searchInput.value);
});

document.querySelector(".search-toggle").addEventListener("click", () => {
  document.querySelector(".search-panel").classList.toggle("open");
  if (document.querySelector(".search-panel").classList.contains("open")) searchInput.focus();
});

document.querySelector(".menu-toggle").addEventListener("click", event => {
  const nav = document.querySelector(".main-nav");
  const open = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));

document.querySelectorAll(".add-button").forEach(button => {
  button.addEventListener("click", () => {
    cartCount++;
    document.querySelector(".cart-count").textContent = cartCount;
    showToast(`${button.dataset.dish} added to your cart`);
  });
});

document.querySelectorAll(".favorite").forEach(button => {
  button.addEventListener("click", () => {
    const active = button.classList.toggle("is-favorite");
    button.textContent = active ? "♥" : "♡";
    showToast(active ? "Added to favorites" : "Removed from favorites");
  });
});

document.querySelector(".cart-button").addEventListener("click", () => {
  showToast(cartCount ? `Your cart has ${cartCount} item${cartCount === 1 ? "" : "s"}` : "Your cart is empty");
});

document.querySelector("#browse-menu").addEventListener("click", () => {
  cards.forEach(card => card.hidden = false);
  searchInput.value = "";
  applyFilters("All", "");
  showToast("Showing all available dishes");
});

const reservationDialog = document.querySelector("#reservation-dialog");
document.querySelector("#reserve-button").addEventListener("click", () => reservationDialog.showModal());
document.querySelector("#reservation-date").min = new Date().toISOString().split("T")[0];

document.querySelector("#reservation-form").addEventListener("submit", event => {
  event.preventDefault();
  reservationDialog.close();
  event.currentTarget.reset();
  showToast("Thanks! Your reservation request has been received.");
});

const filterDialog = document.querySelector("#filter-dialog");
document.querySelector("#dietary-button").addEventListener("click", () => filterDialog.showModal());
document.querySelector("#apply-filters").addEventListener("click", event => {
  event.preventDefault();
  const category = modalCategory.value;
  const query = modalSearch.value;
  searchInput.value = query;
  applyFilters(category, query);
  filterDialog.close();
  document.querySelector("#menu").scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll(".modal").forEach(dialog => {
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
});
