/* =========================================================
   ROYAL CUISINE — MENU PAGE  (js/menu.js)
========================================================= */
"use strict";

/* =========================================================
   1. SETTINGS
========================================================= */
const SLIDE_TIME = 2000;                 // 2 sec per photo
const RESERVE_LINK = "reservation.html"; // <- your reservation page
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1200&q=85";

const U = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=85`;


/* =========================================================
   2. PHOTOS
   - IMAGES      : category photos (card slider + popup fallback)
   - ITEM_IMAGES : exact photo for one dish (optional).
                   Example:  "Greek Salad": "https://....jpg"
========================================================= */
const IMAGES = {
    salad:         ["photo-1512621776951-a57141f2eefd", "photo-1540420773420-3366772f4999", "photo-1515543904379-3d757afe72e4"],
    freshSalad:    ["photo-1540420773420-3366772f4999", "photo-1512621776951-a57141f2eefd", "photo-1547592180-85f173990554"],
    pickle:        ["photo-1472476443507-c7a5948772fc", "photo-1547592180-85f173990554", "photo-1546069901-ba9599a7e63c"],
    sushi:         ["photo-1579871494447-9811cf80d66c", "photo-1579584425555-c3ce17fd4351", "photo-1553621042-f6e147245754"],
    pizza:         ["photo-1513104890138-7c749659a591", "photo-1571407970349-bc81e7e96d47", "photo-1579751626657-72bc17010498"],
    hotAppetizer:  ["photo-1541592106381-b31e9677c0e5", "photo-1601050690597-df0568f70950", "photo-1625944525533-473f1a3d54e7"],
    coldAppetizer: ["photo-1528735602780-2552fd46c7af", "photo-1553909489-cd47e0ef937f", "photo-1565299624946-b28f40a0ae38"],
    soup:          ["photo-1547592180-85f173990554", "photo-1547592166-23ac45744acd", "photo-1476718406336-bb5a9690ee2a"],
    international: ["photo-1512058564366-18510be2db19", "photo-1569718212165-3a8278d5f624", "photo-1563379091339-03246963d51a"],
    indian:        ["photo-1585937421612-70a008356fbe", "photo-1565557623262-b51c2513a641", "photo-1546833999-b9f581a1996d"],
    traditional:   ["photo-1546833999-b9f581a1996d", "photo-1565557623262-b51c2513a641", "photo-1512058564366-18510be2db19"],
    dessert:       ["photo-1488477181946-6428a0291777", "photo-1578985545062-69928b1d9587", "photo-1551024506-0bccd828d307"],
    drinks:        ["photo-1513558161293-cdaf765edfd4", "photo-1544145945-f90425340c7e", "photo-1534353473418-4cfa6c56fd38"]
};
Object.keys(IMAGES).forEach(k => IMAGES[k] = IMAGES[k].map(U));

const ITEM_IMAGES = {
    // "Greek Salad": "https://your-photo-link.jpg",
};


/* =========================================================
   3. MENU DATABASE
========================================================= */
const MENU = [
    { name: "Royal Special Salad", key: "salad", group: "salad", icon: "fa-leaf", subtitle: "FRESH & HEALTHY SELECTION",
      items: ["Chef Special Beef Grilled Salad","Greek Salad","Peanut Salad","Mexican Kidney Bean Salad","Chicken Cashewnut Salad","Beetroot Salad","Coleslaw Salad","Mixed Spicy Chicken Salad","Spicy Ring Onion Salad","Indian Chana Salad","Thai Green Papaya Salad","Arabian Potato Salad","Fresh Mixed Salad","Mixed Sea Food Salad","Guava Salad","Pineapple Salad","Russian Salad","Raita Salad","Arabian Fattoush Salad"] },

    { name: "Fresh Salad", key: "freshSalad", group: "salad", icon: "fa-carrot", subtitle: "GARDEN FRESH INGREDIENTS",
      items: ["Fresh Onion","Fresh Carrot","Fresh Lemon","Fresh Lettuce","Fresh Cucumber","Fresh Green Chilli"] },

    { name: "Pickle & Sauce", key: "pickle", group: "others", icon: "fa-lemon", subtitle: "SIGNATURE CONDIMENTS",
      items: ["Tamarind Pickle","Tomato Ketchup","Seasonal Pickle","Onion Pickle","Vegetable Pickle","Cucumber Pickle","Green Chilli Pickle","Chana Pickle","Green Chilli Sauce","Green Chilli Vinegar Sauce","Cocktail Sauce","Soya Sauce","Hot Plum Pickle","Mango Pickle"] },

    { name: "Sushi", key: "sushi", group: "others", icon: "fa-fish", subtitle: "JAPANESE SPECIALTIES",
      items: ["Vegetable Sushi","Egg Sushi","Chicken Sushi"] },

    { name: "Pizza", key: "pizza", group: "others", icon: "fa-pizza-slice", subtitle: "ITALIAN FAVOURITES",
      items: ["Mexican Pizza"] },

    { name: "Hot Appetizer", key: "hotAppetizer", group: "appetizer", icon: "fa-fire", subtitle: "CRISPY & DELICIOUS BITES",
      items: ["French Fry","Papadum","Fish & Chips","Veg Spring Roll","Veg Tempura","Veg Pakura","Cosmos Wonton","Korean Wonton"] },

    { name: "Cold Appetizer", key: "coldAppetizer", group: "appetizer", icon: "fa-cookie-bite", subtitle: "LIGHT STARTERS",
      items: ["Sandwich","Butter","Jelly","Bread","Chicken Momo","Vegetable Momo"] },

    { name: "Soup Of The Day", key: "soup", group: "soup", icon: "fa-mug-hot", subtitle: "WARM & COMFORTING",
      items: ["Thai Soup Thick","Thai Soup Clear","Szechuan Soup","Chicken Corn Soup","Seafood Soup","Clear Vegetable Soup"] },

    { name: "International Multi Cuisine", key: "international", group: "cuisine", icon: "fa-utensils", subtitle: "FLAVOURS FROM AROUND THE WORLD",
      items: ["Mixed Thai Fried Rice","Young Chow Fried Rice","Mixed Chowmein","Spaghetti Bolognese","Chef Special Land n Sea","Fish Fry","Korean Chicken Ramen","Thai Fried Chicken","Mexican Fried Chicken","B.B.Q Chicken Wings","Mexican Pasta","White Sauce Pasta","Szechuan Fish","Fish with Ginger n Mushroom","Mexican Roasted Potato","Assorted Sauteed Vegetable","Chinese Vegetable","Thai Vegetable","Bean Sprouts Tofu Curry","Crab with Dry Chili Sauce","B.B.Q Crab","Fried Crab"] },

    { name: "Indian Cuisine", key: "indian", group: "cuisine", icon: "fa-pepper-hot", subtitle: "AUTHENTIC INDIAN FLAVOURS",
      items: ["Mutton Korma","Mutton Kacchi","Beef Bhuna","Beef Achari","Chui Jhal Beef","Paneer Butter Masala","Mutton Liver","Mejbani Beef Dal Gosht","Plain Rice","Plain Pulao","Kashmiri Pulao","Jeera Pulao","Fish Kabsa","Chicken Kabsa (Arabian Biryani)","Butter Nan","Plain Nan","Luchi","Chicken Tandoori Kabab","Chicken Resmi Kabab","Smoked Chicken Afghani","Chicken Kala Bhuna","Chicken Mezbani","Indian Chana Chaat","Gujrati Veg","Dal Butter Fry","Dal Tadka"] },

    { name: "Traditional Cuisine", key: "traditional", group: "cuisine", icon: "fa-bowl-rice", subtitle: "AUTHENTIC LOCAL DELICACIES",
      items: ["Fish Vorta","Tomato Vorta","Egg Vorta","Dal Vorta","Begun Vorta","Korolla Vaji","Dherosh Vaji","Kalojira Vorta","Papaya Vorta","Long Bean Vorta","Potato Vorta"] },

    { name: "Dessert", key: "dessert", group: "dessert", icon: "fa-cake-candles", subtitle: "SWEET ENDINGS",
      items: ["Chocolate Pastry","Vanilla Pastry Cake","Red Velvet Pastry","Fruits Cake","Red Velvet Swiss Roll","Shahi Tukra","Laccha Semai","Cream Sweet Pasta","Shahi Jarda","Rice Pudding","Dry Semai","Kunafa","Sour Yoghurt","Strawberry Jelly","Seasonal Fresh Fruits","Kalojam Sweets","Rasgulla"] },

    { name: "Juice N Drinks", key: "drinks", group: "drinks", icon: "fa-martini-glass-citrus", subtitle: "REFRESHING BEVERAGES",
      items: ["Mineral Water","Soft Drinks","Two Types Juice","Raw Tea"] }
];

const TABS = [
    ["all", "All Items", "fa-bell-concierge"],
    ["salad", "Salads", "fa-leaf"],
    ["appetizer", "Appetizers", "fa-fire"],
    ["soup", "Soup", "fa-mug-hot"],
    ["cuisine", "Cuisine", "fa-utensils"],
    ["dessert", "Desserts", "fa-cake-candles"],
    ["drinks", "Drinks", "fa-martini-glass-citrus"],
    ["others", "Others", "fa-ellipsis"]
];


/* =========================================================
   4. HELPERS
========================================================= */
const grid = document.getElementById("menuGrid");
const filterBar = document.getElementById("menuFilter");
const pad = n => String(n).padStart(2, "0");
const getGallery = category => IMAGES[category.key] || [FALLBACK_IMAGE];

grid.innerHTML = ""; // remove the "Preparing your royal menu..." text

function createImage(src, alt, className = "") {
    const img = new Image();
    img.src = src;
    img.alt = alt;
    img.className = className;
    img.loading = "lazy";
    img.decoding = "async";
    img.onerror = function () {
        if (this.dataset.failed) return;
        this.dataset.failed = "true";
        this.src = FALLBACK_IMAGE;
    };
    return img;
}

/* fade the old photo out, bring the new one in */
function swapPhoto(container, src, alt, before = null) {
    const old = container.querySelector(".sl:not(.leave)");
    if (old) {
        old.classList.remove("enter");
        old.classList.add("leave");
        setTimeout(() => old.remove(), 850);
    }
    const img = createImage(src, alt, "sl enter");
    before ? container.insertBefore(img, before) : container.appendChild(img);
}


/* =========================================================
   5. FILTER BUTTONS
========================================================= */
filterBar.innerHTML = TABS.map((tab, i) => `
    <button type="button" class="mf-btn ${i === 0 ? "active" : ""}" data-f="${tab[0]}">
        <i class="fa-solid ${tab[2]}"></i>
        <span>${tab[1]}</span>
    </button>
`).join("");


/* =========================================================
   6. CATEGORY CARDS
========================================================= */
const categoryCards = [];

MENU.forEach(category => {
    const gallery = getGallery(category);

    const card = document.createElement("article");
    card.className = "mc";
    card.dataset.group = category.group;

    card.innerHTML = `
        <div class="mc-img">
            <div class="mc-img-title">
                <span class="mc-img-subtitle">${category.subtitle}</span>
            </div>
        </div>

        <header class="mc-head">
            <span class="mc-ico"><i class="fa-solid ${category.icon}"></i></span>
            <h3>${category.name}</h3>
            <span class="mc-badge">${category.items.length} Item${category.items.length > 1 ? "s" : ""}</span>
        </header>

        <div class="mc-body">
            <ul class="mc-list">
                ${category.items.slice(0, 5).map(item => `<li>${item}</li>`).join("")}
            </ul>
        </div>

        <button type="button" class="mc-more">
            <span>EXPLORE CATEGORY</span>
            <i class="fa-solid fa-arrow-right"></i>
        </button>
    `;
    grid.appendChild(card);

    const imageBox = card.querySelector(".mc-img");
    const imageTitle = card.querySelector(".mc-img-title");
    const alt = category.name + " food photography";

    /* first photo */
    imageBox.insertBefore(createImage(gallery[0], alt, "sl"), imageTitle);

    /* photo slider: changes every 2 sec while the card is on screen */
    let photoIndex = 0, timer = null, visible = false, hovering = false;

    const changePhoto = () => {
        photoIndex = (photoIndex + 1) % gallery.length;
        swapPhoto(imageBox, gallery[photoIndex], alt, imageTitle);
    };
    const startSlider = () => {
        clearInterval(timer);
        if (visible && !hovering && gallery.length > 1) timer = setInterval(changePhoto, SLIDE_TIME);
    };

    card.addEventListener("mouseenter", () => { hovering = true; clearInterval(timer); });
    card.addEventListener("mouseleave", () => { hovering = false; startSlider(); });

    if ("IntersectionObserver" in window) {
        new IntersectionObserver(entries => {
            entries.forEach(entry => {
                visible = entry.isIntersecting;
                if (visible) { card.classList.add("in"); startSlider(); }
                else clearInterval(timer);
            });
        }, { threshold: 0.15 }).observe(card);
    } else {
        card.classList.add("in");
        visible = true;
        startSlider();
    }

    card.querySelector(".mc-more").addEventListener("click", () => openModal(category));

    categoryCards.push({ category, card });
});


/* =========================================================
   7. CTA CARD
========================================================= */
const cta = document.createElement("article");
cta.className = "mc-cta in";
cta.innerHTML = `
    <i class="fa-solid fa-crown"></i>
    <h3>A Feast for Every Taste</h3>
    <p>
        Indulge in a world of flavours with our exquisite international
        buffet menu. Experience exceptional food and royal hospitality.
    </p>
    <a href="${RESERVE_LINK}" class="mc-more">
        <span>RESERVE YOUR TABLE</span>
        <i class="fa-solid fa-arrow-right"></i>
    </a>
`;
grid.appendChild(cta);


/* =========================================================
   8. FILTER LOGIC
========================================================= */
function applyFilter(filter) {
    let visibleCount = 0;

    categoryCards.forEach(({ category, card }) => {
        const show = filter === "all" || category.group === filter;
        card.classList.toggle("hide", !show);

        if (show) {
            visibleCount++;
            card.classList.remove("pop");
            void card.offsetWidth;
            card.classList.add("pop");
        }
    });

    cta.classList.toggle("wide", visibleCount % 3 === 1);
}

filterBar.addEventListener("click", event => {
    const button = event.target.closest(".mf-btn");
    if (!button) return;

    filterBar.querySelectorAll(".mf-btn").forEach(btn => btn.classList.toggle("active", btn === button));
    applyFilter(button.dataset.f);
});

applyFilter("all");


/* =========================================================
   9. CATEGORY POPUP (full list + photo slider)
========================================================= */
const modal = document.createElement("div");
modal.className = "mm";
modal.innerHTML = `
    <div class="mm-box">
        <button type="button" class="mm-close" aria-label="Close menu">
            <i class="fa-solid fa-xmark"></i>
        </button>

        <div class="mm-side">
            <span class="mm-no"></span>
            <h2 class="mm-title"></h2>
            <ul class="mm-list"></ul>
        </div>

        <div class="mm-stage">
            <div class="mm-slides"></div>
            <div class="mm-caption"><small></small><h3></h3></div>
            <div class="mm-arrows">
                <button type="button" class="prev" aria-label="Previous"><i class="fa-solid fa-arrow-left"></i></button>
                <button type="button" class="next" aria-label="Next"><i class="fa-solid fa-arrow-right"></i></button>
            </div>
        </div>
    </div>
`;
document.body.appendChild(modal);

const modalSlides = modal.querySelector(".mm-slides");
const modalList = modal.querySelector(".mm-list");
const modalStage = modal.querySelector(".mm-stage");

let activeCategory = null, currentItem = -1, modalTimer = null;

function modalGo(index) {
    if (!activeCategory) return;

    const items = activeCategory.items;
    const gallery = getGallery(activeCategory);
    const total = items.length;

    index = (index + total) % total;
    if (index === currentItem) return;
    currentItem = index;

    const item = items[index];
    const image = ITEM_IMAGES[item] || gallery[index % gallery.length];

    swapPhoto(modalSlides, image, item + " food photograph");

    modal.querySelector(".mm-caption small").textContent =
        `${activeCategory.name.toUpperCase()}  •  ${pad(index + 1)} / ${pad(total)}`;
    modal.querySelector(".mm-caption h3").textContent = item;

    modalList.querySelectorAll("li").forEach((li, i) => li.classList.toggle("active", i === index));

    const activeLi = modalList.children[index];
    if (activeLi) {
        modalList.scrollTo({
            top: activeLi.offsetTop - modalList.offsetTop - modalList.clientHeight / 2 + activeLi.clientHeight / 2,
            behavior: "smooth"
        });
    }
}

function startModalSlider() {
    clearInterval(modalTimer);
    if (!activeCategory || activeCategory.items.length < 2) return;
    modalTimer = setInterval(() => modalGo(currentItem + 1), SLIDE_TIME);
}

function openModal(category) {
    activeCategory = category;
    currentItem = -1;
    modalSlides.innerHTML = "";

    modal.querySelector(".mm-no").textContent = "CATEGORY " + pad(MENU.indexOf(category) + 1);
    modal.querySelector(".mm-title").textContent = category.name;
    modalList.innerHTML = category.items.map((item, i) => `<li data-i="${i}">${item}</li>`).join("");
    modal.querySelector(".mm-arrows").style.display = category.items.length > 1 ? "flex" : "none";

    modal.classList.add("open");
    document.body.style.overflow = "hidden";

    modalGo(0);
    startModalSlider();
}

function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
    clearInterval(modalTimer);
}

modal.querySelector(".mm-close").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });

modal.querySelector(".next").addEventListener("click", () => { modalGo(currentItem + 1); startModalSlider(); });
modal.querySelector(".prev").addEventListener("click", () => { modalGo(currentItem - 1); startModalSlider(); });

modalList.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;
    modalGo(Number(li.dataset.i));
    startModalSlider();
});

document.addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowRight") { modalGo(currentItem + 1); startModalSlider(); }
    if (e.key === "ArrowLeft")  { modalGo(currentItem - 1); startModalSlider(); }
});

modalStage.addEventListener("mouseenter", () => clearInterval(modalTimer));
modalStage.addEventListener("mouseleave", () => { if (modal.classList.contains("open")) startModalSlider(); });
