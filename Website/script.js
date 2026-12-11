// =====================================
// VELOCITY - COMPLETE script.js
// =====================================


// MOBILE MENU TOGGLE

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        if (navLinks.classList.contains("active")) {
            menuBtn.textContent = "✕";
        } else {
            menuBtn.textContent = "☰";
        }

    });

    // Close menu after clicking a navigation link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuBtn.textContent = "☰";

        });

    });

}


// LIGHT AND DARK THEME TOGGLE

const themeBtn = document.querySelector(".theme-btn");

// Load previously saved theme

const savedTheme = localStorage.getItem("velocity-theme");

if (savedTheme === "light") {

    document.body.classList.add("light-theme");

    if (themeBtn) {
        themeBtn.textContent = "🌙";
    }

} else {

    document.body.classList.remove("light-theme");

    if (themeBtn) {
        themeBtn.textContent = "☀️";
    }

}


// Change theme on button click

if (themeBtn) {

    themeBtn.addEventListener("click", () => {

        document.body.classList.toggle("light-theme");

        if (document.body.classList.contains("light-theme")) {

            themeBtn.textContent = "🌙";

            localStorage.setItem("velocity-theme", "light");

        } else {

            themeBtn.textContent = "☀️";

            localStorage.setItem("velocity-theme", "dark");

        }

    });

}


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const targetSection = document.querySelector(targetId);

        if (targetSection) {

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (navbar) {

        if (window.scrollY > 50) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }

});


// AUTOMATIC FOOTER YEAR

const footerYear = document.querySelector(".footer-year");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}


// CAR CARD INTERACTION

const carCards = document.querySelectorAll(".car-card");

carCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});


// REVEAL ELEMENTS ON SCROLL

const revealElements = document.querySelectorAll(
    ".car-card, .performance-card, .about-content, .about-image, .contact-box"
);

const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


// CONTACT BUTTON INTERACTION

const contactButtons = document.querySelectorAll(
    'a[href="mailto:hello@velocity.example"]'
);

contactButtons.forEach(button => {

    button.addEventListener("click", () => {

        console.log("Contact button clicked!");

    });

});