// Function to initialize Skills section animations
function initSkillsAnimations() {
    const skillCategories = document.querySelectorAll('.skill-category');

    skillCategories.forEach(category => {
        gsap.fromTo(category,
            { opacity: 0, y: 50, scale: 0.95 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: category,
                    start: "top 80%",
                    toggleActions: "play none none none"
                }
            }
        );

        // Animate individual skill items on hover (optional)
        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                gsap.to(item, {
                    y: -5,
                    scale: 1.05,
                    backgroundColor: '#0d9488', // Highlight color
                    color: '#fff',
                    duration: 0.2,
                    ease: "power1.out"
                });
            });
            item.addEventListener('mouseleave', () => {
                gsap.to(item, {
                    y: 0,
                    scale: 1,
                    backgroundColor: 'var(--primary-bg)', // Revert to original
                    color: 'var(--text-color)',
                    duration: 0.2,
                    ease: "power1.out"
                });
            });
        });
    });
}

// initSkillsAnimations(); // Called by main.js's barba.hooks.after