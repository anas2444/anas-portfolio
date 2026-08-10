/* =========================================
   SCROLL REVEAL
========================================= */

ScrollReveal({
    distance: '60px',
    duration: 1500,
    delay: 200,
    reset: false
});


ScrollReveal().reveal('.hero-content', {
    origin: 'top'
});


ScrollReveal().reveal('.about-text', {
    origin: 'left'
});


ScrollReveal().reveal('.stats', {
    origin: 'right'
});


ScrollReveal().reveal('.skill-card', {
    interval: 100,
    origin: 'bottom'
});


ScrollReveal().reveal('.featured-project', {
    origin: 'bottom'
});


ScrollReveal().reveal('.project-card', {
    interval: 100,
    origin: 'bottom'
});


ScrollReveal().reveal('.timeline-item', {
    interval: 150,
    origin: 'left'
});


ScrollReveal().reveal('.contact-text', {
    origin: 'left'
});


ScrollReveal().reveal('.contact-card', {
    interval: 100,
    origin: 'right'
});


/* =========================================
   NAVBAR ON SCROLL
========================================= */

window.addEventListener("scroll", () => {

    const nav = document.querySelector("nav");

    if (window.scrollY > 80) {

        nav.style.padding = "15px 10%";

        nav.style.background = "#0D1117";

    }

    else {

        nav.style.padding = "20px 10%";

        nav.style.background = "rgba(13, 17, 23, 0.9)";

    }

});


/* =========================================
   BACK TO TOP BUTTON
========================================= */

const topBtn = document.getElementById("topBtn");


window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});