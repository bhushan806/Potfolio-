// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// 1. Hero Animations
const heroTl = gsap.timeline();

heroTl.from(".hero-title", {
    y: 100,
    opacity: 0,
    duration: 1.5,
    ease: "power4.out",
    stagger: 0.2,
    delay: 0.2
})
.from(".hero-image-block", {
    x: 50,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out"
}, "-=1")
.from(".gsap-reveal-sub", {
    y: 30,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power3.out"
}, "-=1");

// 2. Scroll Reveal Animations (Fade Up)
gsap.utils.toArray(".gsap-fade-up").forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
});

// 3. Parallax for Project Mockups
gsap.utils.toArray(".project-mockup-img").forEach(elem => {
    gsap.to(elem, {
        scrollTrigger: {
            trigger: elem.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        yPercent: 15,
        ease: "none"
    });
});

// 4. Staggered reveal for Timeline Events
gsap.utils.toArray(".timeline-event").forEach(elem => {
    gsap.from(elem, {
        scrollTrigger: {
            trigger: elem,
            start: "top 85%",
            toggleActions: "play none none reverse"
        },
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });
});

// 5. Tech Wall Interaction (Optional magnetic/color effect handled mostly in CSS, but we can add entrance animation)
gsap.from(".tech-wall span", {
    scrollTrigger: {
        trigger: ".tech-wall",
        start: "top 85%"
    },
    y: 30,
    opacity: 0,
    duration: 0.8,
    stagger: 0.05,
    ease: "power2.out"
});
