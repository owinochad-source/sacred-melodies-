const form = document.getElementById("bookingForm");

if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Booking submitted successfully!");
  });
}