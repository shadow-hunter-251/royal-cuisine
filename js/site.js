/* =========================================================
   ROYAL CUISINE — SHARED NAV & FOOTER LOADER (all pages)
   Pages only need:  <div id="nav-placeholder"></div>
                     <div id="footer-placeholder"></div>
                     <script src="js/site.js"></script>
   Note: fetch() needs a web server (Vercel, Live Server, etc.)
========================================================= */
(function () {
    function loadPart(id, file, done) {
        var el = document.getElementById(id);
        if (!el) return;
        fetch(file)
            .then(function (r) { if (!r.ok) throw new Error("Failed to load " + file); return r.text(); })
            .then(function (html) { el.innerHTML = html; if (done) done(); })
            .catch(function (e) { console.error(e); });
    }

    function initNav() {
        var header = document.querySelector(".header");
        var toggle = document.getElementById("menuToggle");
        var links = document.getElementById("navLinks");

        if (toggle && links) {
            var icon = toggle.querySelector("i");
            var setOpen = function (open) {
                links.classList.toggle("active", open);
                toggle.setAttribute("aria-expanded", String(open));
                if (icon) icon.className = open ? "fas fa-xmark" : "fas fa-bars";
            };
            toggle.addEventListener("click", function () { setOpen(!links.classList.contains("active")); });
            links.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
        }

        var page = (location.pathname.split("/").pop() || "index.html").toLowerCase();
        if (page === "") page = "index.html";
        document.querySelectorAll(".nav-links a").forEach(function (a) {
            var href = (a.getAttribute("href") || "").toLowerCase();
            a.classList.toggle("active", href === page);
        });

        if (header) {
            var onScroll = function () { header.classList.toggle("scrolled", window.scrollY > 30); };
            window.addEventListener("scroll", onScroll, { passive: true });
            onScroll();
        }
    }

    loadPart("nav-placeholder", "nav.html", initNav);
    loadPart("footer-placeholder", "footer.html");
})();


/* =========================================================
   ROYAL CUISINE — LUXURY SCROLL REVEAL
   Sections glide up softly as they enter the screen.
   If JavaScript is off, nothing is hidden (class is added here).
========================================================= */
(function () {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var targets = [
        ".rc-section-heading", ".rc-special-heading", ".rc-intro-stats", ".rc-price-grid",
        ".rc-category-card", ".rc-restaurant-grid > *", ".rc-gallery-item", ".rc-booking-content",
        ".about-section-heading", ".experience-grid .experience-card", ".philosophy-content",
        ".menu-intro", ".pricing-heading", ".reservation-price-card", ".kids-price",
        ".group-content", ".group-card", ".process-item", ".reservation-intro",
        ".reservation-form-wrapper", ".reservation-contact-cta",
        ".contact-section-heading", ".contact-info-card", ".contact-form-card"
    ].join(",");

    function init() {
        var els = document.querySelectorAll(targets);
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (en) {
                if (en.isIntersecting) {
                    en.target.classList.add("lx-in");
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

        els.forEach(function (el, i) {
            el.classList.add("lx-reveal");
            el.style.setProperty("--lx-delay", ((i % 4) * 0.09) + "s");
            io.observe(el);
        });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
    else init();
})();
