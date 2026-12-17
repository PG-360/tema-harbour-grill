/* ===== Tema Harbour Grill — Menu, Popular Dishes, Cart, Theme, Active Nav & Forms ===== */

const CART_STORAGE_KEY = "thg_takeaway_cart_v1";
const THEME_STORAGE_KEY = "thg_theme_v1";

const categoryMeta = {
    starters: {
        label: "Starters",
        description: "Small plates, kebabs, and snacks to start."
    },
    mains: {
        label: "Mains",
        description: "Signature Ghanaian grills, soups, and rice dishes."
    },
    drinks: {
        label: "Drinks",
        description: "Chilled sodas, malts, and local refreshments."
    },
    desserts: {
        label: "Desserts",
        description: "Sweet treats, bakes, and fresh fruit."
    }
};

const baseDishes = [
    {
        id: "kelewele-bites",
        name: "Kelewele Bites",
        category: "starters",
        emoji: "🍌",
        price: 15.0,
        popular: true,
        description: "Spiced fried plantain cubes served with roasted peanuts."
    },
    {
        id: "grilled-suya-skewers",
        name: "Grilled Suya Skewers",
        category: "starters",
        emoji: "🍢",
        price: 25.0,
        popular: true,
        description: "Tender beef skewers dusted with smoky yaji spice."
    },
    {
        id: "kofi-brokeman",
        name: "Kofi Brokeman",
        category: "starters",
        emoji: "🥜",
        price: 12.0,
        popular: false,
        description: "Charcoal-roasted ripe plantain served with crispy groundnuts."
    },
    {
        id: "meat-pie",
        name: "Meat Pie",
        category: "starters",
        emoji: "🥧",
        price: 12.0,
        popular: false,
        description: "Flaky golden pastry stuffed with spiced minced beef."
    },
    {
        id: "bofrot-puff-puff",
        name: "Bofrot (Puff-Puff)",
        category: "starters",
        emoji: "🍩",
        price: 10.0,
        popular: false,
        description: "Warm, fluffy fried dough balls lightly sweetened with nutmeg."
    },
    {
        id: "smoky-jollof-chicken",
        name: "Smoky Jollof & Chicken",
        category: "mains",
        emoji: "🍲",
        price: 40.0,
        popular: true,
        description: "Fire-kissed jollof rice with grilled quarter chicken and shito."
    },
    {
        id: "charcoal-tilapia-banku",
        name: "Charcoal Tilapia & Banku",
        category: "mains",
        emoji: "🐟",
        price: 65.0,
        popular: true,
        description: "Whole grilled tilapia with warm banku, pepper sauce, and salad."
    },
    {
        id: "waakye-special",
        name: "Waakye Special",
        category: "mains",
        emoji: "🍚",
        price: 35.0,
        popular: true,
        description: "Rice and beans served with gari, wele, egg, salad, and shito."
    },
    {
        id: "fried-rice-chicken",
        name: "Fried Rice & Chicken",
        category: "mains",
        emoji: "🍗",
        price: 40.0,
        popular: false,
        description: "Stir-fried veggie rice with crispy grilled chicken and coleslaw."
    },
    {
        id: "chilled-coke",
        name: "Chilled Coke",
        category: "drinks",
        emoji: "🥤",
        price: 10.0,
        popular: false,
        description: "Ice-cold Coca-Cola bottle or can."
    },
    {
        id: "malta-guinness",
        name: "Malta Guinness",
        category: "drinks",
        emoji: "🍺",
        price: 12.0,
        popular: false,
        description: "Rich, non-alcoholic malt drink served ice cold."
    },
    {
        id: "beta-malt",
        name: "Beta Malt",
        category: "drinks",
        emoji: "🧃",
        price: 10.0,
        popular: false,
        description: "Classic sweet malt beverage served chilled."
    },
    {
        id: "chocolate-brownie",
        name: "Chocolate Brownie",
        category: "desserts",
        emoji: "🍫",
        price: 18.0,
        popular: false,
        description: "Warm fudgy brownie made with Ghanaian cocoa."
    },
    {
        id: "plantain-chips",
        name: "Plantain Chips",
        category: "desserts",
        emoji: "🍌",
        price: 8.0,
        popular: false,
        description: "Crispy salted or sweet ripe plantain chips."
    },
    {
        id: "nkatie-cake",
        name: "Nkatie Cake (Peanut Brittle)",
        category: "desserts",
        emoji: "🥜",
        price: 8.0,
        popular: false,
        description: "Crunchy caramelized roasted peanut candy."
    }
];

const extraDishes = Array.isArray(window.THG_EXTRA_DISHES) ? window.THG_EXTRA_DISHES : [];
const dishes = [...baseDishes, ...extraDishes];

let activeCategory = "all";
let searchQuery = "";
let cart = loadCart();

/* ===== Storage Helpers ===== */
function loadCart() {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
        // Ignore storage quota or privacy mode errors
    }
}

function formatGHS(amount) {
    return `GHS ${Number(amount).toFixed(2)}`;
}

/* ===== Active Navigation Highlighting ===== */
function highlightActiveNavLink() {
    const navLinks = document.querySelectorAll("nav a");
    if (!navLinks.length) return;

    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

    navLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) return;

        const cleanHref = href.replace(/^\.?\//, "").replace(/\/+$/, "");
        const linkPath = "/" + cleanHref.replace(/\.html$/, "");

        const isHome =
            (currentPath === "/" || currentPath === "/index.html") &&
            (cleanHref === "" || cleanHref === "index.html");

        const isMatch =
            isHome ||
            currentPath === "/" + cleanHref ||
            currentPath === linkPath;

        if (isMatch) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

/* ===== Theme Management ===== */
function applyTheme(mode) {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark", isDark);

    const themeBtns = document.querySelectorAll("#theme-toggle, [data-theme-toggle]");
    themeBtns.forEach((btn) => {
        btn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
        btn.setAttribute("aria-pressed", String(isDark));
    });

    try {
        localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
    } catch {
        // Ignore storage errors
    }
}

function initTheme() {
    let savedTheme = null;
    try {
        savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
        savedTheme = null;
    }

    if (savedTheme === "dark" || savedTheme === "light") {
        applyTheme(savedTheme);
    } else {
        const prefersDark =
            window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
        applyTheme(prefersDark ? "dark" : "light");
    }

    const themeBtns = document.querySelectorAll("#theme-toggle, [data-theme-toggle]");
    themeBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const nextTheme = document.body.classList.contains("dark") ? "light" : "dark";
            applyTheme(nextTheme);
        });
    });
}

/* ===== Cart Operations ===== */
function getCartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
}

function addToCart(dishId) {
    const dish = dishes.find((d) => d.id === dishId);
    if (!dish) return;

    const existing = cart.find((item) => item.id === dish.id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({
            id: dish.id,
            name: dish.name,
            price: dish.price,
            emoji: dish.emoji,
            qty: 1
        });
    }

    saveCart();
    renderCart();
}

function updateCartQty(dishId, delta) {
    const item = cart.find((entry) => entry.id === dishId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((entry) => entry.id !== dishId);
    }

    saveCart();
    renderCart();
}

function removeFromCart(dishId) {
    cart = cart.filter((entry) => entry.id !== dishId);
    saveCart();
    renderCart();
}

function clearCart() {
    cart = [];
    saveCart();
    renderCart();
}

function renderCart() {
    const count = getCartCount();
    const total = getCartTotal();

    const orderButtons = document.querySelectorAll("#order-btn, .order-count-btn");
    orderButtons.forEach((btn) => {
        btn.textContent = `🛒 Order (${count})`;
    });

    const cartList = document.getElementById("cart-list");
    const cartEmpty = document.getElementById("cart-empty");
    const cartTotalEl = document.getElementById("cart-total");
    const orderSummaryInput = document.getElementById("order-items-summary");
    const orderTotalInput = document.getElementById("order-total-input");

    if (cartTotalEl) {
        cartTotalEl.textContent = formatGHS(total);
    }

    const summaryText = cart.length
        ? cart.map((item) => `${item.qty}x ${item.name} (${formatGHS(item.qty * item.price)})`).join(", ") +
        ` | Total: ${formatGHS(total)}`
        : "No items selected";

    if (orderSummaryInput) {
        orderSummaryInput.value = summaryText;
    }
    if (orderTotalInput) {
        orderTotalInput.value = formatGHS(total);
    }

    if (!cartList) return;

    cartList.innerHTML = "";

    if (!cart.length) {
        if (cartEmpty) cartEmpty.classList.remove("hidden");
        return;
    }

    if (cartEmpty) cartEmpty.classList.add("hidden");

    cart.forEach((item) => {
        const li = document.createElement("li");
        li.className = "cart-item";

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const title = document.createElement("span");
        title.className = "cart-item-title";
        title.textContent = `${item.emoji} ${item.name}`;

        const meta = document.createElement("span");
        meta.className = "cart-item-meta";
        meta.textContent = `${formatGHS(item.price)} each • Subtotal: ${formatGHS(item.qty * item.price)}`;

        info.appendChild(title);
        info.appendChild(meta);

        const controls = document.createElement("div");
        controls.className = "qty-controls";

        const decBtn = document.createElement("button");
        decBtn.type = "button";
        decBtn.className = "qty-dec";
        decBtn.setAttribute("aria-label", `Decrease quantity of ${item.name}`);
        decBtn.textContent = "−";
        decBtn.addEventListener("click", () => updateCartQty(item.id, -1));

        const qtySpan = document.createElement("span");
        qtySpan.textContent = String(item.qty);

        const incBtn = document.createElement("button");
        incBtn.type = "button";
        incBtn.className = "qty-inc";
        incBtn.setAttribute("aria-label", `Increase quantity of ${item.name}`);
        incBtn.textContent = "+";
        incBtn.addEventListener("click", () => updateCartQty(item.id, 1));

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "cart-remove";
        removeBtn.setAttribute("aria-label", `Remove ${item.name} from order`);
        removeBtn.textContent = "×";
        removeBtn.addEventListener("click", () => removeFromCart(item.id));

        controls.appendChild(decBtn);
        controls.appendChild(qtySpan);
        controls.appendChild(incBtn);
        controls.appendChild(removeBtn);

        li.appendChild(info);
        li.appendChild(controls);
        cartList.appendChild(li);
    });
}

/* ===== Dish Card Builder ===== */
function createDishCard(dish) {
    const card = document.createElement("article");
    card.className = "dish-card";

    const top = document.createElement("div");

    const tag = document.createElement("span");
    tag.className = "dish-category-tag";
    tag.textContent = categoryMeta[dish.category]?.label || dish.category;

    const emoji = document.createElement("div");
    emoji.className = "dish-emoji";
    emoji.textContent = dish.emoji;

    const title = document.createElement("h3");
    title.textContent = dish.name;

    const desc = document.createElement("p");
    desc.textContent = dish.description;

    top.appendChild(tag);
    top.appendChild(emoji);
    top.appendChild(title);
    top.appendChild(desc);

    const bottom = document.createElement("div");
    bottom.className = "dish-bottom";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = formatGHS(dish.price);

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = "btn-secondary";
    addBtn.textContent = "Add +";
    addBtn.addEventListener("click", () => addToCart(dish.id));

    bottom.appendChild(price);
    bottom.appendChild(addBtn);

    card.appendChild(top);
    card.appendChild(bottom);

    return card;
}

/* ===== Popular Dishes (Home Page) ===== */
function findPopularContainer() {
    const byId =
        document.getElementById("popular-grid") ||
        document.getElementById("popular-dishes") ||
        document.getElementById("popular-list");
    if (byId) return byId;

    const byClass = document.querySelector(".popular-grid, .popular-dishes");
    if (byClass) return byClass;

    const headings = Array.from(document.querySelectorAll("h1, h2, h3"));
    const popularHeading = headings.find((h) => h.textContent.trim().toLowerCase() === "popular dishes");
    if (popularHeading) {
        const parentCard = popularHeading.closest(".card, section") || popularHeading.parentElement;
        if (parentCard) {
            let grid = parentCard.querySelector(".menu-grid");
            if (!grid) {
                grid = document.createElement("div");
                grid.id = "popular-grid";
                grid.className = "menu-grid";
                parentCard.appendChild(grid);
            }
            return grid;
        }
    }

    return null;
}

function renderPopularDishes() {
    const popularContainer = findPopularContainer();
    if (!popularContainer) return;

    popularContainer.classList.add("menu-grid");
    popularContainer.innerHTML = "";

    const featured = dishes.filter((d) => d.popular);
    const listToRender = featured.length ? featured : dishes.slice(0, 4);

    listToRender.forEach((dish) => {
        popularContainer.appendChild(createDishCard(dish));
    });
}

/* ===== Menu Rendering & Filtering ===== */
function getFilteredDishes() {
    const query = searchQuery.trim().toLowerCase();
    return dishes.filter((dish) => {
        const matchesCategory = activeCategory === "all" || dish.category === activeCategory;
        const matchesQuery =
            !query ||
            dish.name.toLowerCase().includes(query) ||
            dish.description.toLowerCase().includes(query) ||
            dish.category.toLowerCase().includes(query);
        return matchesCategory && matchesQuery;
    });
}

function renderMenu() {
    const menuGrid = document.getElementById("menu-grid");
    if (!menuGrid) return;

    const filtered = getFilteredDishes();
    menuGrid.innerHTML = "";

    if (!filtered.length) {
        menuGrid.classList.remove("menu-grouped");
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "muted";
        emptyMsg.textContent = "No dishes match your search or category filter.";
        menuGrid.appendChild(emptyMsg);
        return;
    }

    const shouldGroupByCategory = activeCategory === "all" || Boolean(categoryMeta[activeCategory]);

    if (shouldGroupByCategory) {
        menuGrid.classList.add("menu-grouped");

        const categoryKeys =
            activeCategory === "all" ? Object.keys(categoryMeta) : [activeCategory];

        categoryKeys.forEach((catKey) => {
            const catDishes = filtered.filter((d) => d.category === catKey);
            if (!catDishes.length) return;

            const group = document.createElement("section");
            group.className = "menu-category-group";

            const header = document.createElement("div");
            header.className = "menu-category-header";

            const heading = document.createElement("h3");
            heading.textContent = categoryMeta[catKey]?.label || catKey;

            header.appendChild(heading);

            if (categoryMeta[catKey]?.description) {
                const sub = document.createElement("p");
                sub.className = "menu-category-desc";
                sub.textContent = categoryMeta[catKey].description;
                header.appendChild(sub);
            }

            const innerGrid = document.createElement("div");
            innerGrid.className = "menu-grid";

            catDishes.forEach((dish) => {
                innerGrid.appendChild(createDishCard(dish));
            });

            group.appendChild(header);
            group.appendChild(innerGrid);
            menuGrid.appendChild(group);
        });
    } else {
        menuGrid.classList.remove("menu-grouped");
        filtered.forEach((dish) => {
            menuGrid.appendChild(createDishCard(dish));
        });
    }
}

function initMenuControls() {
    const searchInput = document.getElementById("menu-search");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = e.target.value || "";
            renderMenu();
        });
    }

    const filterBtns = document.querySelectorAll(".filter-btn");
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            activeCategory = btn.dataset.category || "all";
            filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
            renderMenu();
        });
    });

    renderMenu();
}

/* ===== Netlify Form Submission Helper ===== */
function encodeFormData(form) {
    const data = new FormData(form);
    return new URLSearchParams(data).toString();
}

function initTakeawayOrderForm() {
    const orderForm = document.getElementById("order-form");
    const statusEl = document.getElementById("order-status");
    const clearBtn = document.getElementById("clear-cart-btn");

    if (clearBtn) {
        clearBtn.addEventListener("click", () => {
            clearCart();
            if (statusEl) {
                statusEl.textContent = "Takeaway cart cleared.";
                statusEl.className = "status";
            }
        });
    }

    if (!orderForm) return;

    orderForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!cart.length) {
            if (statusEl) {
                statusEl.textContent = "Please add at least one dish to your takeaway order first.";
                statusEl.className = "status";
            }
            return;
        }

        const nameInput = orderForm.querySelector('[name="name"]');
        const emailInput = orderForm.querySelector('[name="email"]');
        const phoneInput = orderForm.querySelector('[name="phone"]');

        const customerName = nameInput ? nameInput.value.trim() : "Guest";
        const customerEmail = emailInput ? emailInput.value.trim() : "";
        const customerPhone = phoneInput ? phoneInput.value.trim() : "";

        if (!customerName || !customerEmail) {
            if (statusEl) {
                statusEl.textContent = "Please enter your name and email address.";
                statusEl.className = "status";
            }
            return;
        }

        const summaryInput = document.getElementById("order-items-summary");
        const totalInput = document.getElementById("order-total-input");
        const total = getCartTotal();

        if (summaryInput) {
            summaryInput.value =
                cart.map((item) => `${item.qty}x ${item.name}`).join(", ") +
                (customerPhone ? ` | Phone: ${customerPhone}` : "");
        }
        if (totalInput) {
            totalInput.value = formatGHS(total);
        }

        try {
            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: encodeFormData(orderForm)
            });

            if (response.ok) {
                if (statusEl) {
                    statusEl.textContent = `Takeaway order received for ${customerName} (${formatGHS(total)})! Confirmation details will be sent to ${customerEmail}.`;
                    statusEl.className = "status success";
                }
                clearCart();
                orderForm.reset();
            } else {
                throw new Error("Network response was not ok");
            }
        } catch {
            if (statusEl) {
                statusEl.textContent = "Could not submit takeaway order right now. Please try again.";
                statusEl.className = "status";
            }
        }
    });
}

function initReservationForm() {
    const reserveForm = document.getElementById("reserve-form");
    const statusEl = document.getElementById("reserve-status");

    if (!reserveForm) return;

    reserveForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const nameInput = reserveForm.querySelector('[name="name"]');
        const emailInput = reserveForm.querySelector('[name="email"]');
        const guestsInput = reserveForm.querySelector('[name="guests"]');

        const guestName = nameInput ? nameInput.value.trim() : "Guest";
        const guestEmail = emailInput ? emailInput.value.trim() : "";
        const guests = guestsInput ? guestsInput.value : "2";

        if (!guestName || !guestEmail) {
            if (statusEl) {
                statusEl.textContent = "Please fill in your name and email address.";
                statusEl.className = "status";
            }
            return;
        }

        try {
            const response = await fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: encodeFormData(reserveForm)
            });

            if (response.ok) {
                if (statusEl) {
                    statusEl.textContent = `Table for ${guests} reserved for ${guestName}! A confirmation will be sent to ${guestEmail}.`;
                    statusEl.className = "status success";
                }
                reserveForm.reset();
            } else {
                throw new Error("Network response was not ok");
            }
        } catch {
            if (statusEl) {
                statusEl.textContent = "Could not complete reservation right now. Please try again.";
                statusEl.className = "status";
            }
        }
    });
}

function initOrderHeaderButton() {
    const orderBtn = document.getElementById("order-btn");
    if (!orderBtn) return;

    orderBtn.addEventListener("click", () => {
        const cartSection =
            document.getElementById("takeaway-cart") ||
            document.getElementById("cart-section") ||
            document.getElementById("order-form");

        if (cartSection) {
            cartSection.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (!window.location.pathname.includes("menu")) {
            window.location.href = "/menu";
        }
    });
}

/* ===== App Initialization ===== */
document.addEventListener("DOMContentLoaded", () => {
    highlightActiveNavLink();
    initTheme();
    renderCart();
    renderPopularDishes();
    initMenuControls();
    initTakeawayOrderForm();
    initReservationForm();
    initOrderHeaderButton();
});