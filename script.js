/* ==========================================================================
   CACHED DOM SELECTORS
   ========================================================================== */
const header = document.querySelector(".header");
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const contactForm = document.getElementById("contact-form");
const successAlert = document.getElementById("form-success");
const typingTextElement = document.getElementById("typing-text");

// Floating CTA Selector
const floatingCta = document.getElementById("floating-cta");

// Project Filter Selectors
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

// Mouse Glow Selector
const mouseGlow = document.getElementById("mouse-glow");

/* ==========================================================================
   MOBILE NAVIGATION MENU
   ========================================================================== */
function toggleMobileMenu() {
    const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", !isExpanded);
}

function closeMobileMenu() {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", toggleMobileMenu);

navLinks.forEach(link => {
    link.addEventListener("click", closeMobileMenu);
});


/* ==========================================================================
   THROTTLED STICKY NAVBAR SCROLL ACTION (Optimised with requestAnimationFrame)
   ========================================================================== */
let scrollTicking = false;

function handleScrollEffects() {
    const scrollY = window.scrollY;

    // Sticky Header toggle
    if (scrollY > 50) {
        header.classList.add("scroll-active");
    } else {
        header.classList.remove("scroll-active");
    }

    scrollTicking = false;
}

window.addEventListener("scroll", () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(handleScrollEffects);
        scrollTicking = true;
    }
}, { passive: true });


/* ==========================================================================
   ACTIVE PAGE LINK OBSERVER (IntersectionObserver handles nav active highlights)
   ========================================================================== */
const sections = document.querySelectorAll("section[id]");

const observerOptions = {
    root: null,
    rootMargin: "-25% 0px -55% 0px",
    threshold: 0
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach(link => {
                if (link.getAttribute("href") === `#${id}`) {
                    link.classList.add("active");
                } else {
                    link.classList.remove("active");
                }
            });
        }
    });
}, observerOptions);

sections.forEach(section => {
    sectionObserver.observe(section);
});


/* ==========================================================================
   SCROLL REVEAL OBSERVER (Fades elements in smoothly as they enter viewport)
   ========================================================================== */
const revealElements = document.querySelectorAll(".reveal");

const revealObserverOptions = {
    root: null,
    rootMargin: "0px 0px -50px 0px",
    threshold: 0.05
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, revealObserverOptions);

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* ==========================================================================
   SKILLS PROGRESS BAR OBSERVER (Animates progress levels on scroll trigger)
   ========================================================================== */
const progressBars = document.querySelectorAll(".progress-bar-fill");

const progressObserverOptions = {
    root: null,
    rootMargin: "0px 0px -20px 0px",
    threshold: 0.1
};

const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const targetWidth = entry.target.getAttribute("data-progress");
            entry.target.style.width = targetWidth;
            progressObserver.unobserve(entry.target);
        }
    });
}, progressObserverOptions);

progressBars.forEach(bar => {
    progressObserver.observe(bar);
});


/* ==========================================================================
   PROJECT FILTERING LOGIC
   ========================================================================== */
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        filterButtons.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-filter");

        projectCards.forEach(card => {
            const cardCategory = card.getAttribute("data-category");

            if (category === "all" || cardCategory === category) {
                card.classList.remove("filtered-out");
                window.requestAnimationFrame(() => {
                    card.classList.remove("fade-out");
                });
            } else {
                card.classList.add("fade-out");
                card.addEventListener("transitionend", function hideHandler(e) {
                    if (e.propertyName === 'opacity' && card.classList.contains("fade-out")) {
                        card.classList.add("filtered-out");
                    }
                    card.removeEventListener("transitionend", hideHandler);
                });
            }
        });
    });
});


/* ==========================================================================
   TYPING TEXT ANIMATION
   ========================================================================== */
const words = ["Software Engineer", "AI Developer", "Full Stack Builder", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingSpeed = 100;       
const erasingSpeed = 50;       
const delayBetweenWords = 2200; 

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let nextDelay = isDeleting ? erasingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
        nextDelay = delayBetweenWords;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        nextDelay = 400; 
    }

    setTimeout(typeEffect, nextDelay);
}

document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
});


/* ==========================================================================
   FLOATING CTA SCROLL & INPUT FOCUS
   ========================================================================== */
if (floatingCta) {
    floatingCta.addEventListener("click", (event) => {
        event.preventDefault(); // Stop default instant page snap

        // Retrieve contact section element
        const targetSection = document.getElementById("contact");
        if (targetSection) {
            // Scroll to the contact form smoothly
            targetSection.scrollIntoView({
                behavior: "smooth"
            });

            // Focus the Name text input field after scroll animation ends (approx 600ms)
            setTimeout(() => {
                const nameInput = document.getElementById("name");
                if (nameInput) {
                    nameInput.focus();
                }
            }, 600);
        }
    });
}


/* ==========================================================================
   INTERACTIVE MOUSE-FOLLOW GLOW (GPU accelerated 60fps translation)
   ========================================================================== */
if (mouseGlow) {
    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    
    // Lerp factor for smooth easing (0.1 means 10% interpolation per frame)
    const easing = 0.08;

    // Track mouse coordinates globally
    window.addEventListener("mousemove", (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
    }, { passive: true });

    function updateGlowPosition() {
        // Linear Interpolation (Lerp) creates a delayed, premium drag effect
        currentX += (targetX - currentX) * easing;
        currentY += (targetY - currentY) * easing;

        // Translate the glow element center onto the cursor coordinates (offsetting 200px half-width)
        mouseGlow.style.transform = `translate3d(${currentX - 200}px, ${currentY - 200}px, 0)`;

        // Keep loop running
        window.requestAnimationFrame(updateGlowPosition);
    }
    
    // Start tracking loop
    window.requestAnimationFrame(updateGlowPosition);
}


/* ==========================================================================
   INTERACTIVE CONTACT FORM SUBMISSION
   ========================================================================== */
if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !subject || !message) return;

        const submitBtn = contactForm.querySelector("button[type='submit']");
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>';

        setTimeout(() => {
            contactForm.classList.add("hidden");
            successAlert.classList.remove("hidden");
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
            
            setTimeout(() => {
                successAlert.classList.add("hidden");
                contactForm.classList.remove("hidden");
            }, 6000);

        }, 1200);
    });
}


/* ==========================================================================
   REAL-TIME INTERACTIVE CANVAS PARTICLES
   ========================================================================== */
function initCanvasParticles() {
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = [];
    let animationFrameId;

    // Mouse coordinates relative to viewport
    let mouse = { x: null, y: null, radius: 120 };

    window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener("mouseleave", () => {
        mouse.x = null;
        mouse.y = null;
    }, { passive: true });

    // Handle resize
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.vx = (Math.random() - 0.5) * 0.4; // slow drift
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 1.5 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            // Bounce off edges
            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Mouse interaction (gentle repulsion)
            if (mouse.x !== null && mouse.y !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist < mouse.radius) {
                    const force = (mouse.radius - dist) / mouse.radius;
                    // Move particle away
                    this.x += (dx / dist) * force * 0.8;
                    this.y += (dy / dist) * force * 0.8;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(99, 102, 241, 0.28)";  /* Brighter particles */
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        // Scale particle count by screen size to avoid overload on massive screens
        const particleCount = Math.floor((canvas.width * canvas.height) / 18000);
        const count = Math.min(Math.max(particleCount, 40), 90); // Cap between 40 and 90 particles
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function drawLines() {
        const maxDist = 100;
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const p1 = particles[i];
                const p2 = particles[j];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const dist = Math.hypot(dx, dy);

                if (dist < maxDist) {
                    const alpha = (1 - dist / maxDist) * 0.22;  /* More visible lines */
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
                    ctx.lineWidth = 0.8;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        if (document.hidden) {
            animationFrameId = requestAnimationFrame(animate);
            return;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        drawLines();

        animationFrameId = requestAnimationFrame(animate);
    }

    // Initialize
    window.addEventListener("resize", resizeCanvas, { passive: true });
    resizeCanvas();
    animate();
}

// Add to DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
    initCanvasParticles();
});

