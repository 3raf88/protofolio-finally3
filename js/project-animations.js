// Function to initialize Project section animations
function initProjectAnimations() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        gsap.fromTo(card,
            { opacity: 0, y: 100 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%", // Animation starts when top of card is 85% down the viewport
                    toggleActions: "play none none none" // Play once on scroll down
                }
            }
        );
    });
}

// initProjectAnimations(); // Called by main.js's barba.hooks.after