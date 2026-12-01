// ==========================================
// DINEFLOW MENU PAGE - JAVASCRIPT
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // Get HTML elements
    const cards = [...document.querySelectorAll(".dish-card")];
    const categoryButtons = [...document.querySelectorAll(".filter-chip")];

    const menuSearch = document.getElementById("menu-search");
    const headerSearch = document.getElementById("header-search");

    const clearSearch = document.getElementById("clear-search");
    const resultCount = document.getElementById("result-count");

    const noResults = document.getElementById("no-results");
    const resetMenu = document.getElementById("reset-menu");

    const menuGrid = document.getElementById("menu-grid");
    const toast = document.getElementById("toast");

    const cartCount = document.querySelector(".cart-count");

    const menuToggle = document.querySelector(".menu-toggle");
    const mainNav = document.querySelector(".main-nav");

    const searchToggle = document.querySelector(".search-toggle");
    const searchPanel = document.querySelector(".search-panel");

    let activeCategory = "All";
    let toastTimer;

    // ==========================================
    // SHOPPING CART
    // ==========================================

    let cartQuantity = Number(
        localStorage.getItem("dineflowCartQuantity") || 0
    );

    if (!Number.isFinite(cartQuantity) || cartQuantity < 0) {
        cartQuantity = 0;
    }

    function updateCartCount() {

        if (cartCount) {
            cartCount.textContent = cartQuantity;
        }

    }

    // ==========================================
    // TOAST NOTIFICATION
    // ==========================================

    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            toast.classList.remove("show");

        }, 2300);

    }

    // ==========================================
    // MENU CATEGORY FILTERING
    // ==========================================

    function chooseCategory(category) {

        activeCategory = category;

        categoryButtons.forEach(button => {

            const isActive =
                button.dataset.category === category;

            button.classList.toggle("selected", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        filterMenu();

    }

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            chooseCategory(button.dataset.category);

        });

    });

    // ==========================================
    // MENU SEARCH AND FILTERING
    // ==========================================

    function filterMenu() {

        const term = (menuSearch?.value || "")
            .trim()
            .toLowerCase();

        let visibleCount = 0;

        cards.forEach(card => {

            const categoryMatches =
                activeCategory === "All" ||
                card.dataset.category === activeCategory;

            const searchableText = (
                (card.dataset.name || "") + " " +
                (card.dataset.description || "")
            ).toLowerCase();

            const searchMatches =
                !term || searchableText.includes(term);

            const shouldShow =
                categoryMatches && searchMatches;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }

        });

        // Update number of displayed dishes

        if (resultCount) {

            resultCount.textContent =
                `${visibleCount} ${visibleCount === 1 ? "dish" : "dishes"}`;

        }

        // Display empty search message

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }

        if (menuGrid) {
            menuGrid.hidden = visibleCount === 0;
        }

        // Display or hide clear-search button

        if (clearSearch) {
            clearSearch.hidden = !term;
        }

    }

    // Main menu search

    menuSearch?.addEventListener("input", () => {

        if (headerSearch) {
            headerSearch.value = menuSearch.value;
        }

        filterMenu();

    });

    // Header search

    headerSearch?.addEventListener("input", () => {

        if (menuSearch) {
            menuSearch.value = headerSearch.value;
        }

        filterMenu();

        if (menuSearch) {
            menuSearch.focus();
        }

    });

    // Clear search button

    clearSearch?.addEventListener("click", () => {

        if (menuSearch) {
            menuSearch.value = "";
        }

        if (headerSearch) {
            headerSearch.value = "";
        }

        filterMenu();

        menuSearch?.focus();

    });

    // Reset menu button

    resetMenu?.addEventListener("click", () => {

        if (menuSearch) {
            menuSearch.value = "";
        }

        if (headerSearch) {
            headerSearch.value = "";
        }

        chooseCategory("All");

    });

    // ==========================================
    // FAVOURITE BUTTONS
    // ==========================================

    document.querySelectorAll(".favorite").forEach(button => {

        button.addEventListener("click", () => {

            const isFavourite =
                button.classList.toggle("is-favorite");

            button.textContent =
                isFavourite ? "♥" : "♡";

            button.setAttribute(
                "aria-pressed",
                String(isFavourite)
            );

            const dishName =
                button.closest(".dish-card")?.dataset.name || "Dish";

            showToast(
                isFavourite
                    ? `${dishName} added to favourites`
                    : `${dishName} removed from favourites`
            );

        });

    });

    // ==========================================
    // ADD TO CART
    // ==========================================

    document.querySelectorAll(".add-button").forEach(button => {

        button.addEventListener("click", () => {

            cartQuantity++;

            // Save cart quantity in browser storage

            localStorage.setItem(
                "dineflowCartQuantity",
                String(cartQuantity)
            );

            updateCartCount();

            showToast(
                `${button.dataset.dish || "Dish"} added to your cart`
            );

        });

    });

    // ==========================================
    // MOBILE NAVIGATION
    // ==========================================

    menuToggle?.addEventListener("click", () => {

        const isOpen =
            mainNav?.classList.toggle("open") || false;

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.textContent =
            isOpen ? "×" : "☰";

    });

    // Close navigation after selecting a page

    mainNav?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("open");

            menuToggle?.setAttribute(
                "aria-expanded",
                "false"
            );

            if (menuToggle) {
                menuToggle.textContent = "☰";
            }

        });

    });

    // ==========================================
    // HEADER SEARCH PANEL
    // ==========================================

    searchToggle?.addEventListener("click", () => {

        const isOpen =
            searchPanel?.classList.toggle("open") || false;

        searchToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        if (isOpen && headerSearch) {
            headerSearch.focus();
        }

    });

    // ==========================================
    // NOTIFICATIONS
    // ==========================================

    document
        .querySelector(".notification-button")
        ?.addEventListener("click", () => {

            showToast("You're all caught up!");

        });

    // ==========================================
    // CART BUTTON
    // ==========================================

    document
        .querySelector(".cart-button")
        ?.addEventListener("click", () => {

            showToast(
                `You have ${cartQuantity} ${
                    cartQuantity === 1 ? "item" : "items"
                } in your cart`
            );

        });

    // ==========================================
    // INITIALIZE MENU
    // ==========================================

    updateCartCount();

    filterMenu();

});