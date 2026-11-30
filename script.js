
// ========================================
// ASTRA PORTFOLIO — MAIN JAVASCRIPT
// ========================================


// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            if (navLinks.classList.contains("active")) {
                icon.classList.replace("fa-bars", "fa-xmark");
            } else {
                icon.classList.replace("fa-xmark", "fa-bars");
            }
        }
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");

            const icon = menuToggle.querySelector("i");

            if (icon) {
                icon.classList.replace("fa-xmark", "fa-bars");
            }
        });
    });
}


// 2. AUTOMATIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// 3. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(`
    .section-heading,
    .about-text,
    .about-cards,
    .skill-card,
    .project-card,
    .education-card,
    .certification-card,
    .resume-content,
    .contact-content,
    .hero-content,
    .hero-image,
    .skill-group,
    .education-item,
    .fact-card
`);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(element => {
        element.classList.add("reveal");
        observer.observe(element);
    });

} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// 4. SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }

    });

});


// 5. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll("#navLinks a");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navigationLinks.forEach(link => {
                    link.classList.remove("active-link");

                    if (link.getAttribute("href") ===
                        "#" + entry.target.id) {
                        link.classList.add("active-link");
                    }
                });

            }

        });

    }, {
        threshold: 0.35
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}


// 6. PROJECT CARD HOVER EFFECT

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);

    });

});


// 7. ASTRA CURSOR GLOW

const cursorGlow = document.querySelector(".cursor-glow");

if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {

    window.addEventListener("mousemove", event => {

        cursorGlow.style.left = event.clientX + "px";
        cursorGlow.style.top = event.clientY + "px";
        cursorGlow.style.opacity = "1";

    });

    document.addEventListener("mouseleave", () => {
        cursorGlow.style.opacity = "0";
    });

}


// 8. REDUCED MOTION ACCESSIBILITY

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reduce-motion");
}

console.log("Astra Portfolio JavaScript Loaded Successfully!");
