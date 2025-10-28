// Function to initialize Contact section animations
function initContactAnimations() {
    const contactForm = document.querySelector('.contact-form');
    const socialLinks = document.querySelector('.social-links');

    if (contactForm && socialLinks) {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

        tl.fromTo(contactForm,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 0.8 }
        );

        tl.fromTo(socialLinks,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, delay: -0.4 }
        );

        // Hover effect for form inputs (optional)
        const formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(input => {
            input.addEventListener('focus', () => {
                gsap.to(input, { borderColor: '#0d9488', boxShadow: '0 0 0 3px rgba(13, 148, 136, 0.3)', duration: 0.2 });
            });
            input.addEventListener('blur', () => {
                gsap.to(input, { borderColor: 'var(--border-color)', boxShadow: 'none', duration: 0.2 });
            });
        });
    }
}

// initContactAnimations(); // Called by main.js's barba.hooks.after