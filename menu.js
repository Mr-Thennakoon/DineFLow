document.addEventListener("DOMContentLoaded", () => {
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


    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            toast.classList.remove("show");

        }, 2300);

    }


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


        if (resultCount) {

            resultCount.textContent =
                `${visibleCount} ${visibleCount === 1 ? "dish" : "dishes"}`;

        }


        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }

        if (menuGrid) {
            menuGrid.hidden = visibleCount === 0;
        }


        if (clearSearch) {
            clearSearch.hidden = !term;
        }

    }

    menuSearch?.addEventListener("input", () => {

        if (headerSearch) {
            headerSearch.value = menuSearch.value;
        }

        filterMenu();

    });

    headerSearch?.addEventListener("input", () => {

        if (menuSearch) {
            menuSearch.value = headerSearch.value;
        }

        filterMenu();

        if (menuSearch) {
            menuSearch.focus();
        }

    });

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

    resetMenu?.addEventListener("click", () => {

        if (menuSearch) {
            menuSearch.value = "";
        }

        if (headerSearch) {
            headerSearch.value = "";
        }

        chooseCategory("All");

    });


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

    document.querySelectorAll(".add-button").forEach(button => {

        button.addEventListener("click", () => {

            cartQuantity++;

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


    document
        .querySelector(".notification-button")
        ?.addEventListener("click", () => {

            showToast("You're all caught up!");

        });


    document
        .querySelector(".cart-button")
        ?.addEventListener("click", () => {

            showToast(
                `You have ${cartQuantity} ${
                    cartQuantity === 1 ? "item" : "items"
                } in your cart`
            );

        });

    updateCartCount();

    filterMenu();

});