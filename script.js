// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => links.classList.toggle('open'));

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Simple contact form handler (demo)
function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  if (!name || !email || !message) {
    alert('Please fill out all fields.');
    return;
  }
  alert(`Thanks, ${name}! I will reach out to ${email} soon.`);
  e.target.reset();
}
