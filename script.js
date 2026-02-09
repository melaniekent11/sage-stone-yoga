// Sage & Stone Yoga - JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const mobileMenu = document.querySelector('.mobile-menu');
  const navLinks = document.querySelector('.nav-links');

  if (mobileMenu) {
    mobileMenu.addEventListener('click', function() {
      navLinks.classList.toggle('active');
    });
  }

  // Close mobile menu when clicking a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });

  // Contact Form Handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const formData = new FormData(this);
      const name = formData.get('name');

      // Show success message
      const successMsg = document.createElement('div');
      successMsg.style.cssText = `
        background: #1A1A1A;
        color: #FFFFFF;
        padding: 1.25rem 1.5rem;
        margin-top: 1.5rem;
        text-align: center;
        font-size: 0.9375rem;
        letter-spacing: 0.02em;
      `;
      successMsg.textContent = `Thank you, ${name}. We'll be in touch soon.`;

      this.reset();
      this.appendChild(successMsg);

      setTimeout(() => successMsg.remove(), 5000);
    });
  }
});
