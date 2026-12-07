const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const guests = Number(document.getElementById("guests").value);
    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;

    const message = document.getElementById("formMessage");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9\s-]{7,15}$/;

    if (name.length < 3) {
        showMessage("Please enter a valid name.", "error");
        return;
    }

    if (!emailRegex.test(email)) {
        showMessage("Please enter a valid email.", "error");
        return;
    }

    if (!phoneRegex.test(phone)) {
        showMessage("Please enter a valid phone number.", "error");
        return;
    }

    if (guests < 1 || guests > 20) {
        showMessage("Guests must be between 1 and 20.", "error");
        return;
    }

    const selectedDate = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!date || selectedDate < today) {
        showMessage("Please select a valid booking date.", "error");
        return;
    }

    if (!time) {
        showMessage("Please select a booking time.", "error");
        return;
    }

    showMessage(
        "Your reservation request has been submitted successfully!",
        "success"
    );

    reservationForm.reset();
});

function showMessage(text, type) {
    const message = document.getElementById("formMessage");
    message.textContent = text;
    message.className = type + " mt-3";
}