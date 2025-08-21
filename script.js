// toggle nav menu
const toggleBtn = document.querySelector(".mobile-nav-toggle");
const nav = document.getElementById("navbar");

toggleBtn.addEventListener("click", () => {
  nav.classList.toggle("show");
});

// whatsapp form
const form = document.getElementById('whatsappForm');
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const fullMessage = `👋 Hello, I'm ${name}%0A📧 Email: ${email}%0A📝 Message: ${message}`;
  const phone = '201096226495'; // رقمك بدون صفر

  const url = `https://wa.me/${phone}?text=${fullMessage}`;
  window.open(url, '_blank');
});

document.querySelector('.mobile-nav-toggle').addEventListener('click', () => {
  document.getElementById('navbar').classList.toggle('show');
});
function toggleMenu() {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('show');
}


