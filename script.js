gsap.registerPlugin(ScrollTrigger);

/* ------------------ ANIMACIÓN TITULOS HEADER -------------- */

const heroTl = gsap.timeline({
    defaults: { ease: "power2.out", duration: 1 }
});

heroTl
    .from(".cabecera h1", { opacity: 0, y: 50, duration: 1.2 })
    .from(".cabecera p", { opacity: 0, y: 30 }, "-=0.8")
    .from(".botones-cabecera a", { opacity: 0, scale: 0.8, stagger: 0.2 }, "-=0.5");

/* ---------------- ANIMACIÓN TÍTULO Y SUBTÍTULO SERVICIOS ------------- */

gsap.from(".seccion-servicios .titulo-servicios, .seccion-servicios .subtitulo-servicios", {
    opacity: 0,
    y: 50,
    duration: 1.5,
    stagger: 0.2,
    ease: "power2.out",
    scrollTrigger: {
        trigger: ".seccion-servicios",
        start: "top 85%",
        toggleActions: "play none none none",
    }
});

/* --------------- ANIMACIONES TARJETAS -----------------*/

gsap.from("#auditoria", {
    x: -600,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".servicios-grid",
        start: "top 80%",
        toggleActions: "play none none none",
    }
});

gsap.from("#renovables", {
    x: 600,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".servicios-grid",
        start: "top 80%",
        toggleActions: "play none none none",
    }
});

gsap.from("#eficiencia", {
    x: -600,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
        trigger: "#eficiencia",
        start: "top 85%",
        toggleActions: "play none none none",
    }
});

gsap.from("#asesoria", {
    x: 600,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
    scrollTrigger: {
        trigger: "#asesoria",
        start: "top 85%",
        toggleActions: "play none none none",
    }
});

/* ----------------- ANIMACIÓN BOTÓN --------------- */

gsap.from(".contacto", {
    opacity: 0,
    y: 30,
    duration: 1,
    scrollTrigger: {
        trigger: ".contacto",
        start: "top 90%",
        toggleActions: "play none none none",
    }
});

gsap.to(".contacto .btn-primary", {
    scale: 1.05,
    boxShadow: "0 0 15px rgba(21, 128, 61, 0.7)",
    duration: 0.5,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
});

/* ---------------------- ANIMACIÓN FOOTER (BOTE) -------------------*/

gsap.from(".footer", {
    y: 100,
    duration: 2,
    ease: "bounce.out",
    scrollTrigger: {
        trigger: ".seccion-servicios",
        start: "bottom 95%",
        toggleActions: "play none none none",
    }
});

/* -------------------- ANIMACIÓN EXTRA -----------------------*/ 
/* Cuando pasas el ratón por encima del rayo, da vueltas y cambia de color */

const logoIcon = document.querySelectorAll(".logo-icon");
logoIcon.forEach(logoIcon => {
    logoIcon.addEventListener("mouseenter", () => {
        gsap.to(logoIcon, {
            rotation: 360,
            color: "#ffc107",
            duration: 0.5,
            ease: "power1.out"
        });
    });

    logoIcon.addEventListener("mouseleave", () => {
        gsap.to(logoIcon, {
            rotation: 0,
            color: "var(--color-acento1)",
            duration: 0.5,
            ease: "power1.out"
        });
    });
});