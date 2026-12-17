// ===== 1. Menu Data =====
const dishes = [
    // Starters
    { id: 1, name: "Kelewele Bites", category: "starters", price: 15, emoji: "🍌", desc: "Spiced fried plantain cubes served with roasted peanuts." },
    { id: 2, name: "Grilled Suya Skewers", category: "starters", price: 25, emoji: "🍢", desc: "Tender beef skewers dusted with smoky yaji spice." },
    { id: 15, name: "Kofi Brokeman", category: "starters", price: 12, emoji: "🥜", desc: "Charcoal-roasted ripe plantain served with crispy groundnuts." },
    { id: 16, name: "Meat Pie", category: "starters", price: 12, emoji: "🥧", desc: "Flaky golden pastry stuffed with spiced minced beef." },
    { id: 17, name: "Bofrot (Puff-Puff)", category: "starters", price: 10, emoji: "🍩", desc: "Warm, fluffy fried dough balls lightly sweetened with nutmeg." },
    { id: 18, name: "Spring Rolls", category: "starters", price: 15, emoji: "🌯", desc: "Crispy veggie and chicken rolls served with pepper sauce." },
    { id: 19, name: "Gizzard Kebab", category: "starters", price: 20, emoji: "🍢", desc: "Grilled spiced chicken gizzards with onions and bell peppers." },
    { id: 31, name: "Chichinga (Beef Kebab)", category: "starters", price: 18, emoji: "🥩", desc: "Smoky charcoal-grilled beef skewers with onions and pepper." },
    { id: 32, name: "Samosa (3 pcs)", category: "starters", price: 15, emoji: "🥟", desc: "Crispy triangular pastries filled with spiced beef or veggies." },
    { id: 33, name: "Yam Chips & Shito", category: "starters", price: 15, emoji: "🍟", desc: "Golden fried yam strips served with spicy house shito." },
    { id: 34, name: "Spicy Chicken Wings", category: "starters", price: 25, emoji: "🍗", desc: "Crispy grilled wings tossed in local pepper sauce." },

    // Mains
    { id: 3, name: "Smoky Jollof & Chicken", category: "mains", price: 40, emoji: "🍛", desc: "Fire-kissed jollof rice with grilled quarter chicken and shito." },
    { id: 4, name: "Banku & Grilled Tilapia", category: "mains", price: 55, emoji: "🐟", desc: "Freshly grilled whole tilapia with hot pepper sauce and onions." },
    { id: 5, name: "Fufu & Light Soup", category: "mains", price: 45, emoji: "🍲", desc: "Freshly pounded fufu served with spicy goat or chicken light soup." },
    { id: 6, name: "Waakye Special", category: "mains", price: 35, emoji: "🍚", desc: "Rice and beans served with gari, wele, egg, salad, and shito." },
    { id: 7, name: "Fried Rice & Chicken", category: "mains", price: 40, emoji: "🍗", desc: "Stir-fried veggie rice with crispy grilled chicken and coleslaw." },
    { id: 35, name: "Banku & Okro Stew", category: "mains", price: 42, emoji: "🍲", desc: "Fresh banku served with rich okro stew, crab, wele, and beef." },
    { id: 36, name: "Red-Red & Fried Plantain", category: "mains", price: 30, emoji: "🫘", desc: "Hearty black-eyed pea stew in palm oil with sweet fried plantain." },
    { id: 37, name: "Omo Tuo & Groundnut Soup", category: "mains", price: 45, emoji: "🥣", desc: "Soft rice balls served with rich peanut soup and chicken or goat." },
    { id: 38, name: "Kenkey & Fried Fish", category: "mains", price: 35, emoji: "🐟", desc: "Ga kenkey served with crispy fried fish, shito, and fresh pepper." },
    { id: 39, name: "Kontomire Stew & Boiled Yam", category: "mains", price: 38, emoji: "🌿", desc: "Palava sauce with agushie, boiled yam, and fried fish or egg." },
    { id: 40, name: "Plain Rice & Beef Stew", category: "mains", price: 35, emoji: "🍛", desc: "Steamed jasmine rice with rich Ghanaian tomato beef stew." },

    // Drinks
    { id: 8, name: "Chilled Coke", category: "drinks", price: 10, emoji: "🥤", desc: "Ice-cold Coca-Cola bottle or can." },
    { id: 9, name: "Fanta Orange", category: "drinks", price: 10, emoji: "🍊", desc: "Refreshing chilled Fanta orange soda." },
    { id: 10, name: "Sprite", category: "drinks", price: 10, emoji: "🍋", desc: "Crisp lemon-lime soda served cold." },
    { id: 11, name: "Malta Guinness", category: "drinks", price: 12, emoji: "🍺", desc: "Rich, non-alcoholic malt drink served ice cold." },
    { id: 20, name: "Beta Malt", category: "drinks", price: 10, emoji: "🥤", desc: "Classic sweet malt beverage served chilled." },
    { id: 21, name: "Alvaro (Pear / Pineapple)", category: "drinks", price: 10, emoji: "🍐", desc: "Sparkling malt-based fruit drink served cold." },
    { id: 22, name: "Kalyppo", category: "drinks", price: 6, emoji: "🧃", desc: "Chilled Ghanaian fruit juice pack (pineapple, orange, or mango)." },
    { id: 23, name: "Chilled Sobolo", category: "drinks", price: 8, emoji: "🌺", desc: "House-brewed spiced hibiscus drink with ginger and pineapple." },
    { id: 24, name: "Asaana (Caramelized Corn)", category: "drinks", price: 10, emoji: "🌽", desc: "Traditional sweet fermented corn drink served chilled with milk." },
    { id: 25, name: "Bottled Water", category: "drinks", price: 5, emoji: "💧", desc: "Ice-cold still mineral water." },

    // Desserts
    { id: 12, name: "Plantain Chips", category: "desserts", price: 8, emoji: "🍌", desc: "Crispy salted or sweet ripe plantain chips." },
    { id: 13, name: "Rock Buns", category: "desserts", price: 10, emoji: "🧁", desc: "Crunchy-on-the-outside, soft-on-the-inside classic rock buns." },
    { id: 26, name: "Sweet Cake Slice", category: "desserts", price: 15, emoji: "🍰", desc: "Freshly baked vanilla or marble sponge cake slice." },
    { id: 14, name: "Chocolate Brownie", category: "desserts", price: 18, emoji: "🍫", desc: "Warm fudgy brownie made with Ghanaian cocoa." },
    { id: 27, name: "Nkatie Cake (Peanut Brittle)", category: "desserts", price: 8, emoji: "🥜", desc: "Crunchy caramelized roasted peanut candy." },
    { id: 28, name: "Kube Cake (Coconut Toffee)", category: "desserts", price: 8, emoji: "🥥", desc: "Chewy, caramelized grated coconut sweet treat." },
    { id: 29, name: "FanIce Cup", category: "desserts", price: 12, emoji: "🍦", desc: "Chilled classic vanilla, strawberry, or chocolate ice cream." },
    { id: 30, name: "Fresh Pineapple & Watermelon", category: "desserts", price: 12, emoji: "🍍", desc: "Sweet chilled local fruit bowl sliced to order." }
];

const categoryMeta = {
    starters: { title: "Starters", subtitle: "Small plates, kebabs, and snacks to start." },
    mains: { title: "Mains", subtitle: "Signature Ghanaian grills, soups, and rice dishes." },
    drinks: { title: "Drinks", subtitle: "Chilled sodas, malts, and local refreshments." },
    desserts: { title: "Desserts", subtitle: "Sweet treats, bakes, and fresh fruit." }
};

// ===== Active Navigation Link Highlighting =====
function highlightActiveNavLink() {
    const navLinks = document.querySelectorAll("nav a");
    if (!navLinks.length) return;

    const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
    const currentHash = window.location.hash;
    const isHomePage = currentPath === "/" || currentPath === "/index.html";

    const hasSectionHashMatch =
        isHomePage &&
        currentHash &&
        Array.from(navLinks).some((link) => (link.getAttribute("href") || "") === currentHash);

    navLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";

        if (href.startsWith("#")) {
            if (href === currentHash) {
                link.setAttribute("aria-current", "page");
            } else {
                link.removeAttribute("aria-current");
            }
            return;
        }

        const cleanHref = href.replace(/^\.?\//, "").replace(/\/+$/, "");
        const linkPath = "/" + cleanHref.replace(/\.html$/, "");

        const isHome =
            !hasSectionHashMatch &&
            isHomePage &&
            (cleanHref === "" || cleanHref === "index.html");

        const isMatch =
            isHome ||
            (!hasSectionHashMatch && (currentPath === "/" + cleanHref || currentPath === linkPath));

        if (isMatch) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

highlightActiveNavLink();

window.addEventListener("hashchange", highlightActiveNavLink);

document.querySelectorAll("nav a").forEach((link) => {
    link.addEventListener("click", () => {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("#")) {
            document.querySelectorAll("nav a").forEach((a) => a.removeAttribute("aria-current"));
            link.setAttribute("aria-current", "page");
        }
    });
});

// ===== 2. Menu & Popular Dishes Rendering =====
let activeCategory = "all";
const menuGrid = document.getElementById("menu-grid");
const popularGrid = document.getElementById("popular-grid");
const searchInput = document.getElementById("menu-search");
const filterButtons = document.querySelectorAll(".filter-btn");

function formatCategoryLabel(category) {
    return categoryMeta[category] ? categoryMeta[category].title : category;
}

function createDishCard(dish, showDishCategoryHeader = true) {
    const card = document.createElement("article");
    card.className = "dish-card";
    const dishHeader = showDishCategoryHeader
        ? `<div class="dish-category-tag">${formatCategoryLabel(dish.category)}</div>`
        : "";

    card.innerHTML = `
      <div>
        ${dishHeader}
        <div class="dish-emoji">${dish.emoji}</div>
        <h3>${dish.name}</h3>
        <p>${dish.desc}</p>
      </div>
      <div class="dish-bottom">
        <span class="price">GHS ${dish.price.toFixed(2)}</span>
        <button class="btn-secondary add-to-cart" data-id="${dish.id}" type="button">
          Add +
        </button>
      </div>
    `;
    return card;
}

function bindAddToCartButtons() {
    document.querySelectorAll(".add-to-cart").forEach((btn) => {
        btn.addEventListener("click", () => addToCart(Number(btn.dataset.id)));
    });
}

function renderPopularDishes() {
    if (!popularGrid) return;

    const popularIds = [1, 2, 3, 4, 11, 23, 13, 14];
    const popularDishes = dishes.filter((dish) => popularIds.includes(dish.id));

    popularGrid.innerHTML = "";
    popularDishes.forEach((dish) => {
        popularGrid.appendChild(createDishCard(dish, true));
    });
    bindAddToCartButtons();
}

function createCategoryGroup(categoryKey, items) {
    const group = document.createElement("div");
    group.className = "menu-category-group";

    const meta = categoryMeta[categoryKey] || {
        title: formatCategoryLabel(categoryKey),
        subtitle: ""
    };

    const heading = document.createElement("div");
    heading.className = "menu-category-header";
    heading.innerHTML = `
      <h3>${meta.title}</h3>
      ${meta.subtitle ? `<span class="muted">${meta.subtitle}</span>` : ""}
    `;

    const subGrid = document.createElement("div");
    subGrid.className = "menu-grid";
    items.forEach((dish) => {
        subGrid.appendChild(createDishCard(dish, true));
    });

    group.appendChild(heading);
    group.appendChild(subGrid);
    return group;
}

function renderMenu() {
    if (!menuGrid) return;

    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    const filtered = dishes.filter((dish) => {
        const matchesCategory = activeCategory === "all" || dish.category === activeCategory;
        const matchesSearch =
            dish.name.toLowerCase().includes(query) ||
            dish.desc.toLowerCase().includes(query) ||
            formatCategoryLabel(dish.category).toLowerCase().includes(query);
        return matchesCategory && matchesSearch;
    });

    menuGrid.innerHTML = "";
    if (filtered.length === 0) {
        menuGrid.innerHTML = `<p class="muted">No dishes match your search.</p>`;
        return;
    }

    if (activeCategory === "all") {
        menuGrid.classList.add("menu-grouped");
        Object.keys(categoryMeta).forEach((catKey) => {
            const catItems = filtered.filter((d) => d.category === catKey);
            if (catItems.length > 0) {
                menuGrid.appendChild(createCategoryGroup(catKey, catItems));
            }
        });
    } else if (categoryMeta[activeCategory]) {
        menuGrid.classList.add("menu-grouped");
        menuGrid.appendChild(createCategoryGroup(activeCategory, filtered));
    } else {
        menuGrid.classList.remove("menu-grouped");
        filtered.forEach((dish) => {
            menuGrid.appendChild(createDishCard(dish, true));
        });
    }

    bindAddToCartButtons();
}

if (filterButtons.length > 0) {
    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterButtons.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.dataset.category;
            renderMenu();
        });
    });
}

if (searchInput) {
    searchInput.addEventListener("input", renderMenu);
}

renderPopularDishes();
renderMenu();

// ===== 3. Takeaway Cart & Local Storage =====
let cart = JSON.parse(localStorage.getItem("temaRestaurantCart")) || [];

const cartBtn = document.getElementById("cart-btn");
const cartSection = document.getElementById("cart-section");
const cartCount = document.getElementById("cart-count");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart-btn");
const checkoutBtn = document.getElementById("checkout-btn");
const cartStatus = document.getElementById("cart-status");
const orderForm = document.getElementById("order-form");
const orderName = document.getElementById("order-name");
const orderPhone = document.getElementById("order-phone");
const orderEmail = document.getElementById("order-email");
const orderItemsInput = document.getElementById("order-items-input");
const orderTotalInput = document.getElementById("order-total-input");
const orderStatus = document.getElementById("order-status") || cartStatus;

const FORMSPREE_ORDER_URL = "https://formspree.io/f/xbgyadea";
const FORMSPREE_RESERVATION_URL = "https://formspree.io/f/mvkrbzna";

function saveCart() {
    localStorage.setItem("temaRestaurantCart", JSON.stringify(cart));
}

function buildOrderSummary() {
    return cart
        .map((item) => `${item.qty}x ${item.name} (GHS ${(item.price * item.qty).toFixed(2)})`)
        .join(", ");
}

function syncOrderHiddenFields() {
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemsSummary = buildOrderSummary();

    if (orderItemsInput) orderItemsInput.value = itemsSummary;
    if (orderTotalInput) orderTotalInput.value = `GHS ${totalPrice.toFixed(2)}`;
}

function updateCartUI() {
    if (!cartCount || !cartTotalEl || !cartItemsEl || !cartSection) return;

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCount.textContent = totalItems;
    cartTotalEl.textContent = totalPrice.toFixed(2);
    syncOrderHiddenFields();

    if (cart.length > 0) {
        cartSection.classList.remove("hidden");
    }

    cartItemsEl.innerHTML = "";
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<li class="muted">Your order is empty. Add a dish from the menu!</li>`;
        return;
    }

    cart.forEach((item) => {
        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
      <span>${item.emoji} ${item.name}</span>
      <div class="qty-controls">
        <button class="qty-dec" data-id="${item.id}" type="button" aria-label="Decrease quantity">−</button>
        <span>${item.qty}</span>
        <button class="qty-inc" data-id="${item.id}" type="button" aria-label="Increase quantity">+</button>
        <strong>GHS ${(item.price * item.qty).toFixed(2)}</strong>
      </div>
    `;
        cartItemsEl.appendChild(li);
    });

    document.querySelectorAll(".qty-dec").forEach((btn) => {
        btn.addEventListener("click", () => changeQty(Number(btn.dataset.id), -1));
    });
    document.querySelectorAll(".qty-inc").forEach((btn) => {
        btn.addEventListener("click", () => changeQty(Number(btn.dataset.id), 1));
    });
}

function addToCart(dishId) {
    const dish = dishes.find((d) => d.id === dishId);
    if (!dish) return;

    const existing = cart.find((item) => item.id === dishId);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...dish, qty: 1 });
    }

    if (cartStatus) cartStatus.textContent = "";
    if (orderStatus && orderStatus !== cartStatus) orderStatus.textContent = "";
    saveCart();
    updateCartUI();
}

function changeQty(dishId, delta) {
    const item = cart.find((i) => i.id === dishId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter((i) => i.id !== dishId);
    }
    saveCart();
    updateCartUI();
}

if (cartBtn && cartSection) {
    cartBtn.addEventListener("click", () => {
        cartSection.classList.toggle("hidden");
        cartSection.scrollIntoView({ behavior: "smooth" });
    });
}

if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
        cart = [];
        if (cartStatus) cartStatus.textContent = "";
        if (orderStatus && orderStatus !== cartStatus) orderStatus.textContent = "";
        saveCart();
        updateCartUI();
    });
}

async function submitTakeawayOrder() {
    if (cart.length === 0) {
        if (orderStatus) {
            orderStatus.textContent = "Please add at least one dish first.";
            orderStatus.className = "status";
        }
        return;
    }

    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const orderSummaryText = buildOrderSummary();
    syncOrderHiddenFields();

    const nameVal = orderName ? orderName.value.trim() : "Takeaway Guest";
    const phoneVal = orderPhone ? orderPhone.value.trim() : "";
    const emailVal = orderEmail ? orderEmail.value.trim() : "";

    if (orderForm) {
        if (nameVal.length < 2 || phoneVal.length < 9 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
            if (orderStatus) {
                orderStatus.textContent = "Please enter your name, valid phone number, and email.";
                orderStatus.className = "status";
            }
            return;
        }
    }

    const encodedBody = new URLSearchParams({
        "form-name": (orderForm && orderForm.getAttribute("name")) || "takeaway-order",
        name: nameVal,
        phone: phoneVal,
        email: emailVal,
        items: orderSummaryText || (orderItemsInput ? orderItemsInput.value : ""),
        total: `GHS ${totalPrice.toFixed(2)}`
    }).toString();

    try {
        const response = await fetch(FORMSPREE_ORDER_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
                "Accept": "application/json"
            },
            body: encodedBody
        });

        if (!response.ok) {
            throw new Error(`Submission failed with status ${response.status}`);
        }

        if (orderStatus) {
            orderStatus.textContent = "Order confirmed! Our kitchen in Tema is preparing it now.";
            orderStatus.className = "status success";
        }

        cart = [];
        saveCart();
        updateCartUI();
        if (orderForm) orderForm.reset();
    } catch (error) {
        console.warn("Takeaway order submission error:", error);
        if (orderStatus) {
            orderStatus.textContent = "Could not send your order right now. Please try again.";
            orderStatus.className = "status";
        }
    }
}

if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
        e.preventDefault();
        submitTakeawayOrder();
    });
} else if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        submitTakeawayOrder();
    });
}

updateCartUI();

// ===== 4. Theme Toggle =====
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    if (themeToggle) {
        themeToggle.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    }
}

const savedTheme = localStorage.getItem("temaRestaurantTheme") || "light";
applyTheme(savedTheme === "dark");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const isDark = !document.body.classList.contains("dark");
        applyTheme(isDark);
        localStorage.setItem("temaRestaurantTheme", isDark ? "dark" : "light");
    });
}

// ===== 5. Table Reservation Form Validation & Formspree Submission =====
const reserveForm = document.getElementById("reserve-form");
const resName = document.getElementById("res-name");
const resPhone = document.getElementById("res-phone");
const resEmail = document.getElementById("res-email");
const resGuests = document.getElementById("res-guests");
const resDate = document.getElementById("res-date");

const resNameError = document.getElementById("res-name-error");
const resPhoneError = document.getElementById("res-phone-error");
const resEmailError = document.getElementById("res-email-error");
const resDateError = document.getElementById("res-date-error");
const resStatus = document.getElementById("res-status");

if (reserveForm) {
    reserveForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        let valid = true;

        if (resName.value.trim().length < 2) {
            resNameError.textContent = "Please enter your name.";
            valid = false;
        } else {
            resNameError.textContent = "";
        }

        if (resPhone.value.trim().length < 9) {
            resPhoneError.textContent = "Please enter a valid phone number.";
            valid = false;
        } else {
            resPhoneError.textContent = "";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(resEmail.value.trim())) {
            resEmailError.textContent = "Please enter a valid email address.";
            valid = false;
        } else {
            resEmailError.textContent = "";
        }

        if (!resDate.value) {
            resDateError.textContent = "Please pick a date and time.";
            valid = false;
        } else {
            resDateError.textContent = "";
        }

        if (!valid) {
            resStatus.textContent = "Please fix the fields above.";
            resStatus.className = "status";
            return;
        }

        const guestCount = resGuests.value;
        const customerName = resName.value.trim();
        const customerEmail = resEmail.value.trim();

        const encodedBody = new URLSearchParams({
            "form-name": reserveForm.getAttribute("name") || "table-reservation",
            name: customerName,
            phone: resPhone.value.trim(),
            email: customerEmail,
            guests: guestCount,
            date: resDate.value
        }).toString();

        try {
            const response = await fetch(FORMSPREE_RESERVATION_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    "Accept": "application/json"
                },
                body: encodedBody
            });

            if (!response.ok) {
                throw new Error(`Submission failed with status ${response.status}`);
            }

            resStatus.textContent = `Table for ${guestCount} reserved for ${customerName}! A confirmation will be sent to ${customerEmail}.`;
            resStatus.className = "status success";
            reserveForm.reset();
        } catch (error) {
            console.warn("Reservation submission error:", error);
            resStatus.textContent = "Could not send your reservation right now. Please try again or call us.";
            resStatus.className = "status";
        }
    });
}

// ===== 6. Live Exchange Rate via Fetch API =====
const exchangeRateEl = document.getElementById("exchange-rate");

async function loadExchangeRate() {
    if (!exchangeRateEl) return;

    try {
        const response = await fetch("https://open.er-api.com/v6/latest/GHS");
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }

        const data = await response.json();
        const usdRate = data.rates && data.rates.USD;

        if (typeof usdRate === "number") {
            exchangeRateEl.textContent = `Prepared fresh to order with local Tema ingredients • Live rate: GHS 1.00 ≈ $${usdRate.toFixed(4)} USD`;
        } else {
            exchangeRateEl.textContent = "Prepared fresh to order with local Tema ingredients.";
        }
    } catch (error) {
        console.warn("Exchange rate fetch failed:", error);
        exchangeRateEl.textContent = "Prepared fresh to order with local Tema ingredients.";
    }
}

loadExchangeRate();