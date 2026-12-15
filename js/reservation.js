document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("reservationForm");

    if (!form) return;

    const experienceInputs = document.querySelectorAll('input[name="experience"]');
    const areaSelect = document.getElementById("diningArea");
    const dateInput = document.getElementById("reservationDate");
    const timeSelect = document.getElementById("reservationTime");

    const areaNote = document.getElementById("areaNote");

    const summaryExperience = document.getElementById("summaryExperience");
    const summaryArea = document.getElementById("summaryArea");
    const summaryGuests = document.getElementById("summaryGuests");
    const summaryDate = document.getElementById("summaryDate");


    /* =====================================
       SET MINIMUM BOOKING DATE
    ===================================== */

    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateInput.min = localToday;


    /* =====================================
       TIME OPTIONS
    ===================================== */

    function updateTimeOptions() {

        const experience = document.querySelector(
            'input[name="experience"]:checked'
        )?.value;

        timeSelect.innerHTML = '<option value="">Select Time</option>';

        let times = [];

        if (experience === "Lunch Buffet") {
            times = [
                "12:00 PM",
                "12:30 PM",
                "1:00 PM",
                "1:30 PM",
                "2:00 PM",
                "2:30 PM",
                "3:00 PM"
            ];
        }

        if (experience === "Dinner Buffet") {
            times = [
                "7:00 PM",
                "7:30 PM",
                "8:00 PM",
                "8:30 PM",
                "9:00 PM",
                "9:30 PM",
                "10:00 PM"
            ];
        }

        times.forEach(function (time) {

            const option = document.createElement("option");

            option.value = time;
            option.textContent = time;

            timeSelect.appendChild(option);

        });

        updateSummary();
    }


    experienceInputs.forEach(function (input) {
        input.addEventListener("change", updateTimeOptions);
    });


    /* =====================================
       AREA INFORMATION
    ===================================== */

    function updateAreaNote() {

        const area = areaSelect.value;

        if (area === "Main Hall") {

            areaNote.innerHTML =
                '<span>✦</span> Main Hall group reservation requires a minimum of 300 guests. Please contact us for group arrangements.';

        } else if (area === "Rooftop") {

            areaNote.innerHTML =
                '<span>✦</span> Rooftop group reservation: Minimum 100 guests for lunch and 120 guests for dinner.';

        } else {

            areaNote.innerHTML =
                '<span>✦</span> Please select your dining experience and area.';

        }

        updateSummary();
    }

    areaSelect.addEventListener("change", updateAreaNote);


    /* =====================================
       LIVE BOOKING SUMMARY
    ===================================== */

    function updateSummary() {

        const experience = document.querySelector(
            'input[name="experience"]:checked'
        )?.value || "Not selected";

        const area = areaSelect.value || "Not selected";

        const adults = Number(form.elements["adults"].value || 0);
        const children = Number(form.elements["children"].value || 0);

        const guestTotal = adults + children;

        const guestText = guestTotal > 0
            ? `${guestTotal} Guests (${adults} Adults, ${children} Children)`
            : "Not selected";

        let dateText = "Not selected";

        if (dateInput.value) {
            const date = new Date(dateInput.value + "T00:00:00");

            dateText = date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });
        }

        summaryExperience.textContent = experience;
        summaryArea.textContent = area;
        summaryGuests.textContent = guestText;
        summaryDate.textContent = dateText;
    }


    form.addEventListener("input", updateSummary);
    form.addEventListener("change", updateSummary);


    /* =====================================
       DATE VALIDATION
    ===================================== */

    dateInput.addEventListener("change", function () {

        if (dateInput.value && dateInput.value < localToday) {

            alert("Please select today or a future date.");

            dateInput.value = "";
        }

        updateSummary();
    });


    /* =====================================
       FORM SUBMISSION
    ===================================== */

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const formData = new FormData(form);

        const adults = Number(formData.get("adults") || 0);
        const children = Number(formData.get("children") || 0);

        if (adults + children < 1) {
            alert("Please select at least one guest.");
            return;
        }

        const booking = {

            bookingId: "RC-" + Date.now(),

            experience: formData.get("experience"),

            diningArea: formData.get("diningArea"),

            reservationDate: formData.get("reservationDate"),

            reservationTime: formData.get("reservationTime"),

            adults: adults,

            children: children,

            totalGuests: adults + children,

            guestName: formData.get("guestName"),

            phone: formData.get("phone"),

            email: formData.get("email"),

            occasion: formData.get("occasion"),

            specialRequest: formData.get("specialRequest"),

            status: "Pending",

            submittedAt: new Date().toISOString()

        };


        // keep a copy in this browser
        try {
            const existingBookings = JSON.parse(
                localStorage.getItem("royalCuisineReservations") || "[]"
            );
            existingBookings.push(booking);
            localStorage.setItem(
                "royalCuisineReservations",
                JSON.stringify(existingBookings)
            );
        } catch (e) { /* storage blocked: ignore */ }

        // send the request to the restaurant on WhatsApp (no backend needed)
        const lines = [
            "*New Reservation Request - Royal Cuisine*",
            "Booking ID: " + booking.bookingId,
            "",
            "Experience: " + booking.experience,
            "Dining Area: " + booking.diningArea,
            "Date: " + booking.reservationDate,
            "Time: " + booking.reservationTime,
            "Guests: " + booking.totalGuests + " (" + adults + " adults, " + children + " children)",
            "",
            "Name: " + booking.guestName,
            "Phone: " + booking.phone,
            "Email: " + (booking.email || "-"),
            "Occasion: " + booking.occasion,
            "Special Request: " + (booking.specialRequest || "-")
        ];
        const waUrl = "https://wa.me/8801771120840?text=" + encodeURIComponent(lines.join("\n"));
        const win = window.open(waUrl, "_blank", "noopener");
        if (!win) { window.location.href = waUrl; }

        alert(
            "Almost done! WhatsApp is opening with your reservation details.\n\n" +
            "Please press SEND in WhatsApp to confirm your request.\n" +
            "Booking ID: " + booking.bookingId
        );

        form.reset();

        timeSelect.innerHTML =
            '<option value="">Select Time</option>';

        updateAreaNote();
        updateSummary();

    });


    /* INITIAL STATE */

    updateSummary();
    updateAreaNote();

});
