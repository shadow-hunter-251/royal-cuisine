
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // CONTACT FORM
    // =====================================

    const contactForm = document.getElementById("contactForm");

    const contactStatus = document.getElementById("contactStatus");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("contactName").value.trim();

            const email = document.getElementById("contactEmail").value.trim();

            const subject = document.getElementById("contactSubject").value.trim();

            const message = document.getElementById("contactMessage").value.trim();


            // VALIDATION

            if (name.length < 2) {

                showMessage("Please enter your full name.", "error");

                return;

            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                showMessage("Please enter a valid email address.", "error");

                return;

            }

            if (message.length < 10) {

                showMessage("Your message must contain at least 10 characters.", "error");

                return;

            }


            // PREPARE WHATSAPP MESSAGE

            const waNumber = "8801771120840";

            const text =
                "Hello Royal Cuisine Team,\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n" +
                "Subject: " + (subject || "General Inquiry") + "\n\n" +
                "Message:\n" + message;

            showMessage("Opening WhatsApp to send your message...", "success");

            window.open(
                "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(text),
                "_blank",
                "noopener"
            );

        });

    }


    // =====================================
    // STATUS MESSAGE
    // =====================================

    function showMessage(message, type) {

        contactStatus.textContent = message;

        if (type === "success") {

            contactStatus.style.color = "#E8BD76";

        } else {

            contactStatus.style.color = "#E78A70";

        }

    }

});


/* MAP: load once the iframe has its final size (fixes the tiny/partial map on phones) */
(function () {
    function start() {
        var frame = document.getElementById("contactMapFrame");
        if (!frame) return;
        var loaded = false;
        function load() {
            if (loaded) return;
            loaded = true;
            frame.src = frame.getAttribute("data-src");
        }
        if ("IntersectionObserver" in window) {
            var io = new IntersectionObserver(function (entries) {
                if (entries[0].isIntersecting) { load(); io.disconnect(); }
            }, { rootMargin: "400px 0px" });
            io.observe(frame);
        } else { load(); }
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
    else start();
})();
