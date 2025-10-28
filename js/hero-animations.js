// Function to initialize Hero section animations
function initHeroAnimations() {
    // Check if the hero elements exist on the current page
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const heroCta = document.getElementById('hero-cta');

    if (heroTitle && heroSubtitle && heroCta) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(heroTitle, 
            { opacity: 0, y: 50 }, 
            { opacity: 1, y: 0, duration: 1.2 }
        );

        tl.fromTo(heroSubtitle, 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration: 1, delay: -0.6 }
        );
        
        tl.fromTo(heroCta, 
            { opacity: 0, scale: 0.8 }, 
            { opacity: 1, scale: 1, duration: 0.8, delay: -0.4 }
        );
    }
}

// Call on initial load if needed (Barba.js will handle subsequent loads)
// initHeroAnimations(); // This will be called by main.js's barba.hooks.after