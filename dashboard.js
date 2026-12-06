
const bookingList = document.getElementById("bookingList");

const bookings = JSON.parse(localStorage.getItem("beautyBookings")) || [];

if (bookings.length === 0) {
    bookingList.innerHTML = "<p>No appointments found.</p>";
} else {
    bookings.forEach(function(booking) {
        const card = document.createElement("div");

        card.className = "booking-card";

        card.innerHTML = `
            <h3>${booking.name}</h3>
            <p>Phone: ${booking.phone}</p>
            <p>Service: ${booking.service}</p>
            <p>Date: ${booking.date}</p>
        `;

        bookingList.appendChild(card);
    });
}

