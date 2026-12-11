document.addEventListener("DOMContentLoaded", function () {

    // HOME PAGE SEARCH
    const searchButton = document.querySelector(".search-box button");
    const destinationInput = document.querySelector(".search-box input[type='text']");
    const dateInput = document.querySelector(".search-box input[type='date']");

    if (searchButton) {
        searchButton.addEventListener("click", function () {

            const destination = destinationInput.value.trim();
            const date = dateInput.value;

            if (destination === "" || date === "") {
                showMessage(
                    "Oops! ⚠️",
                    "Please enter a destination and select a date.",
                    "✈️"
                );
                return;
            }

            let result = document.getElementById("searchResult");

            if (!result) {
                result = document.createElement("p");
                result.id = "searchResult";
                result.style.marginTop = "15px";
                result.style.fontWeight = "bold";
                result.style.textAlign = "center";

                document.querySelector(".search-box").after(result);
            }

            result.textContent =
                "Searching for trips to " +
                destination +
                " on " +
                date;
        });
    }


    // DESTINATION EXPLORE BUTTONS
    const exploreButtons = document.querySelectorAll(".destination-card button");

    exploreButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            showMessage(
                "Explore Destination 🌍",
                "Opening destination details...",
                "🌴"
            );
        });
    });


    // SERVICE WORKER
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("service-worker.js")
            .then(function () {
                console.log("Service Worker Registered");
            })
            .catch(function (error) {
                console.log("Service Worker Error:", error);
            });
    }


    // BOOKING FORM
    const bookingForm = document.querySelector("#bookingForm");

    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.querySelector("#name");
            const email = document.querySelector("#bookingEmail");
            const destination = document.querySelector("#destination");
            const date = document.querySelector("#travelDate");
            const travellers = document.querySelector("#travellers");
            const travelType = document.querySelector("#travelType");

            // REMOVE OLD HIGHLIGHTS
            const fields = [
                name,
                email,
                destination,
                date,
                travellers,
                travelType
            ];

            fields.forEach(function (field) {
                if (field) {
                    field.style.border = "";
                }
            });


            // CHECK NAME
            if (!name || name.value.trim() === "") {
                name.style.border = "2px solid #e74c3c";

                showMessage(
                    "Name Required ⚠️",
                    "Please enter your full name.",
                    "👤"
                );

                name.focus();
                return;
            }


            // CHECK EMAIL
            if (!email || email.value.trim() === "") {
                email.style.border = "2px solid #e74c3c";

                showMessage(
                    "Email Required ⚠️",
                    "Please enter your email address.",
                    "📧"
                );

                email.focus();
                return;
            }


            // CHECK DESTINATION
            if (!destination || destination.value === "") {
                destination.style.border = "2px solid #e74c3c";

                showMessage(
                    "Destination Required ⚠️",
                    "Please select your destination.",
                    "🌍"
                );

                destination.focus();
                return;
            }


            // CHECK DATE
            if (!date || date.value === "") {
                date.style.border = "2px solid #e74c3c";

                showMessage(
                    "Travel Date Required ⚠️",
                    "Please select your travel date.",
                    "📅"
                );

                date.focus();
                return;
            }


            // CHECK TRAVELLERS
            if (!travellers || travellers.value === "") {
                travellers.style.border = "2px solid #e74c3c";

                showMessage(
                    "Travellers Required ⚠️",
                    "Please enter the number of travellers.",
                    "👥"
                );

                travellers.focus();
                return;
            }


            // CHECK TRAVEL TYPE
            if (!travelType || travelType.value === "") {
                travelType.style.border = "2px solid #e74c3c";

                showMessage(
                    "Travel Type Required ⚠️",
                    "Please select your travel type.",
                    "🧳"
                );

                travelType.focus();
                return;
            }


            // BOOKING SUCCESS
            showBookingSuccess(
                name.value,
                destination.value,
                date.value,
                travellers.value,
                travelType.value
            );

        });
    }


    // CONTACT FORM
    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.querySelector("#contactName");
            const email = document.querySelector("#contactEmail");
            const message = document.querySelector("#message");

            if (
                name &&
                email &&
                message &&
                name.value.trim() !== "" &&
                email.value.trim() !== "" &&
                message.value.trim() !== ""
            ) {

                showMessage(
                    "Message Sent Successfully! 🎉",
                    "Thank you for contacting TravelGo.",
                    "💌"
                );

                contactForm.reset();

            } else {

                showMessage(
                    "Oops! ⚠️",
                    "Please complete all contact details.",
                    "📝"
                );
            }
        });
    }


    // HOTEL BOOK BUTTONS
    const hotelButtons = document.querySelectorAll(".book-btn");

    hotelButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            showMessage(
                "Hotel Selected! 🏨",
                "Redirecting you to the booking page...",
                "🏨"
            );

            setTimeout(function () {
                window.location.href = "bookings.html";
            }, 1200);

        });

    });


    // NORMAL MESSAGE POPUP
    function showMessage(title, message, icon) {

        const oldPopup = document.getElementById("travelGoPopup");

        if (oldPopup) {
            oldPopup.remove();
        }

        const popup = document.createElement("div");
        popup.id = "travelGoPopup";

        popup.innerHTML = `

            <div style="
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.55);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9998;
            ">

                <div style="
                    background: white;
                    width: 360px;
                    max-width: 85%;
                    padding: 30px;
                    text-align: center;
                    border-radius: 22px;
                    box-shadow: 0 15px 45px rgba(0,0,0,0.3);
                    font-family: Arial, sans-serif;
                ">

                    <div style="
                        font-size: 55px;
                        margin-bottom: 10px;
                    ">
                        ${icon}
                    </div>

                    <h2 style="
                        color: #168aad;
                        margin: 8px 0 12px;
                    ">
                        ${title}
                    </h2>

                    <p style="
                        color: #555;
                        font-size: 16px;
                        margin-bottom: 25px;
                    ">
                        ${message}
                    </p>

                    <button id="popupCloseButton" style="
                        background: #168aad;
                        color: white;
                        border: none;
                        padding: 12px 35px;
                        border-radius: 10px;
                        font-size: 16px;
                        cursor: pointer;
                    ">
                        OK ✓
                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(popup);

        document
            .getElementById("popupCloseButton")
            .addEventListener("click", function () {
                popup.remove();
            });
    }


    // BOOKING SUCCESS POPUP
    function showBookingSuccess(
        name,
        destination,
        date,
        travellers,
        travelType
    ) {

        const popup = document.createElement("div");
        popup.id = "bookingSuccessPopup";

        popup.innerHTML = `

            <div style="
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.6);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
            ">

                <div style="
                    background: white;
                    width: 400px;
                    max-width: 88%;
                    padding: 30px;
                    text-align: center;
                    border-radius: 24px;
                    box-shadow: 0 15px 50px rgba(0,0,0,0.35);
                    font-family: Arial, sans-serif;
                ">

                    <div style="
                        font-size: 60px;
                        margin-bottom: 5px;
                    ">
                        🎉✈️
                    </div>

                    <h2 style="
                        color: #168aad;
                        margin: 8px 0;
                    ">
                        Booking Confirmed!
                    </h2>

                    <p style="
                        color: #555;
                        font-size: 16px;
                        margin-bottom: 20px;
                    ">
                        Your trip has been successfully booked.
                    </p>

                    <div style="
                        background: #f1f9fb;
                        padding: 15px;
                        border-radius: 15px;
                        text-align: left;
                        margin-bottom: 22px;
                    ">

                        <p style="margin: 8px 0;">
                            👤 <b>Name:</b> ${name}
                        </p>

                        <p style="margin: 8px 0;">
                            🌍 <b>Destination:</b> ${destination}
                        </p>

                        <p style="margin: 8px 0;">
                            📅 <b>Travel Date:</b> ${date}
                        </p>

                        <p style="margin: 8px 0;">
                            👥 <b>Travellers:</b> ${travellers}
                        </p>

                        <p style="margin: 8px 0;">
                            🧳 <b>Travel Type:</b> ${travelType}
                        </p>

                    </div>

                    <button id="bookingDoneButton" style="
                        background: #168aad;
                        color: white;
                        border: none;
                        padding: 13px 40px;
                        border-radius: 12px;
                        font-size: 16px;
                        cursor: pointer;
                    ">
                        Done ✓
                    </button>

                </div>

            </div>
        `;

        document.body.appendChild(popup);


        document
            .getElementById("bookingDoneButton")
            .addEventListener("click", function () {

                popup.remove();

                bookingForm.reset();

                const fields = [
                    document.querySelector("#name"),
                    document.querySelector("#bookingEmail"),
                    document.querySelector("#destination"),
                    document.querySelector("#travelDate"),
                    document.querySelector("#travellers"),
                    document.querySelector("#travelType")
                ];

                fields.forEach(function (field) {
                    if (field) {
                        field.style.border = "";
                    }
                });

            });
    }

});
document.addEventListener("DOMContentLoaded", function () {

    // Remove all existing navbars
    document.querySelectorAll("nav").forEach(nav => nav.remove());

    // Create one common navbar
    const navbar = document.createElement("nav");

    navbar.style.cssText = `
        width: 100%;
        height: 68px;
        background: white;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0 45px;
        box-sizing: border-box;
        position: relative;
        z-index: 1000;
    `;

    navbar.innerHTML = `
        <div style="
            font-size:32px;
            font-weight:bold;
            color:#168aad;
            white-space:nowrap;
        ">
            TravelGo ✈️
        </div>

        <div style="
            display:flex;
            align-items:center;
            gap:38px;
            white-space:nowrap;
        ">

            <a href="index.html" style="text-decoration:none;color:#222;font-size:19px;">
                Home
            </a>

            <a href="destinations.html" style="text-decoration:none;color:#222;font-size:19px;">
                Destinations
            </a>

            <a href="hotels.html" style="text-decoration:none;color:#222;font-size:19px;">
                Hotels
            </a>

            <a href="packages.html" style="text-decoration:none;color:#222;font-size:19px;">
                Packages
            </a>

            <a href="bookings.html" style="text-decoration:none;color:#222;font-size:19px;">
                Bookings
            </a>

            <a href="contact.html" style="text-decoration:none;color:#222;font-size:19px;">
                Contact
            </a>

            <a href="login.html" style="
                text-decoration:none;
                background:#168aad;
                color:white;
                font-size:19px;
                padding:13px 30px;
                border-radius:30px;
            ">
                Login
            </a>

        </div>
    `;

    // Put navbar at the top of every page
    document.body.insertBefore(navbar, document.body.firstChild);

});