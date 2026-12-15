
/* =====================================================
   ROYAL CUISINE — HERO IMAGE SLIDER
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const heroSlider = document.getElementById("heroSlider");
    const heroDots = document.querySelectorAll("#heroDots button");

    if (heroSlider && heroDots.length) {

        const heroSlides = heroSlider.querySelectorAll(".hero-slide");

        let currentHero = 0;
        let heroTimer;

        function showHero(index) {

            heroSlides.forEach((slide, i) => {
                slide.classList.toggle("is-active", i === index);
            });

            heroDots.forEach((dot, i) => {
                dot.classList.toggle("active", i === index);
            });

            currentHero = index;
        }

        function nextHero() {
            showHero((currentHero + 1) % heroSlides.length);
        }

        function startHeroTimer() {
            clearInterval(heroTimer);
            heroTimer = setInterval(nextHero, 3000);
        }

        heroDots.forEach((dot, index) => {

            dot.addEventListener("click", function () {
                showHero(index);
                startHeroTimer();
            });

        });

        startHeroTimer();
    }


    /* =================================================
       ROYAL BUFFET SPECIALS — AUTO OFFER ROTATION
    ================================================= */

    const specialSlider = document.getElementById("specialSlider");

    if (specialSlider) {

        const offers = specialSlider.querySelectorAll(".rc-special-card");

        let currentOffer = 0;
        let offerTimer;

        function showOffer(index) {

            offers.forEach((offer, i) => {
                offer.classList.toggle("is-active", i === index);
            });

            currentOffer = index;
        }

        function nextOffer() {

            const nextIndex = (currentOffer + 1) % offers.length;

            showOffer(nextIndex);
        }

        if (offers.length > 1) {

            offerTimer = setInterval(function () {
                nextOffer();
            }, 5000);

        }

    }

});
