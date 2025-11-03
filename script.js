// js/script.js
document.addEventListener('DOMContentLoaded', () => {
  // 1️⃣ Welcome alert
  alert("Welcome to Innkeeper Academy!");

  // 2️⃣ Smooth scroll for navbar links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if(target){
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 3️⃣ Simple form validation
  const form = document.querySelector('form');
  if(form){
    form.addEventListener('submit', function(e) {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if(name === "" || email === "" || message === ""){
        e.preventDefault();
        alert("Please fill in all fields before submitting!");
      } else {
        alert("Thank you! Your message has been sent.");
      }
    });
  }

  // 4️⃣ Optional: Highlight 'Apply Now' button on hover
  const applyBtn = document.querySelector('a[href*="admission.html"]');
  if(applyBtn){
    applyBtn.addEventListener('mouseover', () => {
      applyBtn.style.transform = "scale(1.1)";
      applyBtn.style.transition = "transform 0.3s ease";
    });
    applyBtn.addEventListener('mouseout', () => {
      applyBtn.style.transform = "scale(1)";
    });
  }
});
