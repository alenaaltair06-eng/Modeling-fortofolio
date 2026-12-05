
// ALENA PORTFOLIO

// SCROLL ANIMATION
const revealElements = document.querySelectorAll(
    '.hero-content, .hero-image, .section h2, .section > p, .skill-card, .project-card, .model-card'
);

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add('reveal');
    observer.observe(element);
});

// NAVBAR ACTIVE LINK
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove('active-link');

        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active-link');
        }
    });
});

// CONSOLE
console.log("Welcome to Alena's Portfolio!");
console.log("IT Enthusiast & Model");
