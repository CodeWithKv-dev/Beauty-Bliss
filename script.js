
const galleryImages = document.querySelectorAll(".gallery-container img");
const imagePopup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");
const closePopup = document.getElementById("closePopup");

galleryImages.forEach(function(image) {
    image.addEventListener("click", function() {
        imagePopup.style.display = "flex";
        popupImage.src = image.src;
    });
});

closePopup.addEventListener("click", function() {
    imagePopup.style.display = "none";
});

const appointmentForm = document.getElementById("appointmentForm");
const bookingMessage = document.getElementById("bookingMessage");

appointmentForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const booking = {
        name: appointmentForm.querySelector('input[type="text"]').value,
        phone: appointmentForm.querySelector('input[type="tel"]').value,
        service: appointmentForm.querySelector("select").value,
        date: appointmentForm.querySelector('input[type="date"]').value
    };

    let bookings = JSON.parse(localStorage.getItem("beautyBookings")) || [];

    bookings.push(booking);

    localStorage.setItem("beautyBookings", JSON.stringify(bookings));


    bookingMessage.textContent =
        "Your appointment request has been submitted successfully!";

    bookingMessage.style.color = "#d4af37";

    appointmentForm.reset();
});
