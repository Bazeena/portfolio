const revealElements = document.querySelectorAll(
    "#about, #skills, #experience, #education, #projects, #contact"
);

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});
const skillCards = document.querySelectorAll(".skill-card");

skillCards.forEach((card, index) => {
    card.classList.add("card-reveal");
    card.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(card);
});
/* Project Card Animation */

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card, index) => {
    card.classList.add("card-reveal");
    card.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(card);
});
/* Experience Card Animation */

const experienceCards = document.querySelectorAll(".experience-card");

experienceCards.forEach((card) => {
    card.classList.add("card-reveal");
    observer.observe(card);
});


/* Education Card Animation */

const educationCards = document.querySelectorAll(".education-card");

educationCards.forEach((card, index) => {
    card.classList.add("card-reveal");
    card.style.transitionDelay = `${index * 0.15}s`;
    observer.observe(card);
});
/* Mobile Navigation */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("show-menu");
});
