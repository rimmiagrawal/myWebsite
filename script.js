// script.js - Handles smooth scroll and contact form

// Smooth scroll for anchor links
// (Modern browsers support scroll-behavior: smooth in CSS, but this is a fallback)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Contact form submission (demo only, no backend)
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for reaching out! (This is a demo form.)');
    this.reset();
});
