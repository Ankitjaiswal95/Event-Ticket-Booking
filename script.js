// Toggle event details
document.querySelectorAll(".book-btn").forEach(button => {
  button.addEventListener("click", () => {
    const details = button.nextElementSibling;
    details.classList.toggle("hidden");
    button.textContent = details.classList.contains("hidden") ? "View Details" : "Hide Details";
  });
});

// Booking form validation
document.getElementById("bookingForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const event = document.getElementById("event").value;
  const tickets = document.getElementById("tickets").value;

  if (!name || !email || !event || tickets <= 0) {
    alert("⚠️ Please fill all fields correctly!");
    return;
  }

  alert(`✅ Booking Confirmed!\nName: ${name}\nEvent: ${event}\nTickets: ${tickets}`);
  this.reset();
});
