/* =========================================================
   ROYAL CUISINE — ABOUT PAGE  (js/about.js)
========================================================= */
"use strict";

/* =========================================================
   1. OUR 5 EXPERT CHEFS
   Replace name / photo / text with your real chefs.
   img  : link of the chef's photo (square or portrait works best)
========================================================= */
const CHEFS = [
    {
        tag: "OUR HEAD CHEF",
        title: "The Art Behind", accent: "Every Dish",
        name: "Chef's Name",
        role: "Executive Chef",
        text: [
            "Cooking is more than a profession to me; it is a way of expressing creativity, passion and dedication.",
            "At Royal Cuisine, my vision is to bring together premium ingredients, authentic techniques and bold flavours to create dishes that people remember long after their meal."
        ],
        sign: "Passion in Every Plate",
        img: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=85"
    },
    {
        tag: "OUR CULINARY TEAM",
        title: "Inspired by", accent: "Excellence",
        name: "Chef's Name",
        role: "Senior Chef",
        text: [
            "Great cooking begins with respect for ingredients and attention to every little detail.",
            "My philosophy is simple: keep experimenting, stay inspired and never compromise on quality. Every plate that leaves our kitchen carries our commitment to exceptional dining."
        ],
        sign: "Crafted with Care",
        img: "https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&w=900&q=85"
    },
    {
        tag: "INTERNATIONAL KITCHEN",
        title: "Flavours from", accent: "Around the World",
        name: "Chef's Name",
        role: "International Cuisine Chef",
        text: [
            "From Thai and Chinese to Mexican and Continental, our international kitchen is a journey across continents.",
            "I love turning classic recipes into something fresh, balanced and full of character, so every guest finds a favourite."
        ],
        sign: "A World on Your Plate",
        img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=85"
    },
    {
        tag: "INDIAN & TRADITIONAL KITCHEN",
        title: "Rich Spices,", accent: "Timeless Recipes",
        name: "Chef's Name",
        role: "Indian & Traditional Cuisine Chef",
        text: [
            "Authentic taste comes from patience, fresh spices and recipes handed down with love.",
            "From slow-cooked curries and fragrant pulao to our traditional vortas, I cook the flavours that feel like home."
        ],
        sign: "Taste of Tradition",
        img: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=900&q=85"
    },
    {
        tag: "SWEET ENDINGS",
        title: "The Sweetest", accent: "Finishing Touch",
        name: "Chef's Name",
        role: "Pastry & Dessert Chef",
        text: [
            "A great meal deserves a memorable ending, and dessert is where creativity truly shines.",
            "From velvety pastries to classic favourites like shahi tukra and kunafa, I design every sweet to leave a smile."
        ],
        sign: "Sweet Moments, Royal Style",
        img: "https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&w=900&q=85"
    }
];


/* =========================================================
   2. HELPERS
========================================================= */
const pad = n => String(n).padStart(2, "0");

/* shown automatically if a photo link does not load */
const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a2015"/><stop offset="1" stop-color="#0c0a07"/></linearGradient></defs>' +
    '<rect width="100%" height="100%" fill="url(#g)"/>' +
    '<circle cx="400" cy="330" r="110" fill="none" stroke="#d6b36a" stroke-width="6"/>' +
    '<path d="M180 640c20-130 120-190 220-190s200 60 220 190" fill="none" stroke="#d6b36a" stroke-width="6"/>' +
    '</svg>'
);

function addFallback(img) {
    img.addEventListener("error", function handler() {
        img.removeEventListener("error", handler);
        img.src = FALLBACK_IMG;
    });
}


/* =========================================================
   3. BUILD THE CHEF ROWS
========================================================= */
const chefList = document.getElementById("chefList");

chefList.innerHTML = CHEFS.map((chef, i) => `
    <div class="chef-row">

        <div class="chef-image-wrapper">
            <div class="chef-image">
                <img src="${chef.img}" alt="${chef.role} at Royal Cuisine" loading="lazy">
            </div>
            <span class="chef-image-decoration"></span>
            <span class="chef-number">${pad(i + 1)}</span>
        </div>

        <div class="chef-content">
            <span class="about-eyebrow">${chef.tag}</span>

            <h3>${chef.title} <span class="about-accent">${chef.accent}</span></h3>

            <h4>${chef.name}</h4>
            <p class="chef-role">${chef.role}</p>

            <p class="chef-description">
                ${chef.text.join("<br><br>")}
            </p>

            <div class="chef-signature"><span>${chef.sign}</span></div>
        </div>

    </div>
`).join("");

document.querySelectorAll(".chef-image img, .experience-card img").forEach(addFallback);


/* =========================================================
   4. SCROLL REVEAL
========================================================= */
const revealItems = document.querySelectorAll(
    ".about-section-heading, .experience-card, .chef-image-wrapper, .chef-content, .philosophy-content"
);

revealItems.forEach((el, i) => {
    el.classList.add("about-reveal");
    if (el.classList.contains("experience-card")) {
        el.style.transitionDelay = (i % 4) * 0.12 + "s"; // cards appear one after another
    }
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    revealItems.forEach(el => observer.observe(el));
} else {
    revealItems.forEach(el => el.classList.add("visible"));
}
