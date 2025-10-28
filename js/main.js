// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

    // --- Barba.js Page Transitions ---
    barba.init({
        transitions: [{
            name: 'slide-transition',
            sync: true, // Wait for old page to leave before new page enters

            leave({ current }) {
                // Animation for the current (leaving) page
                return gsap.to(current.container, {
                    opacity: 0,
                    y: -50, // Slides up slightly
                    duration: 0.5,
                    ease: "power2.inOut",
                    onComplete: () => {
                        current.container.remove(); // Remove old container after animation
                    }
                });
            },

            enter({ next }) {
                // Animation for the next (entering) page
                return gsap.from(next.container, {
                    opacity: 0,
                    y: 50, // Slides up from bottom
                    duration: 0.5,
                    ease: "power2.inOut"
                });
            },
            
            // This hook runs after the new page is in the DOM but before `enter` animation starts
            // Useful for re-initializing JS specific to the new page
            beforeEnter({ next }) {
                // Update active class for navigation links
                document.querySelectorAll('.nav-item').forEach(link => {
                    link.classList.remove('active');
                    if (link.href === next.url.href) {
                        link.classList.add('active');
                    }
                });
            }
        }]
    });

    // --- GSAP Animations (Global or Page-Specific Initializations) ---
    // Barba.js `after` hook is crucial here to re-run animations for new pages
    barba.hooks.after(() => {
        // Re-initialize hero animations on homepage
        if (barba.history.current.namespace === 'homepage') {
            initHeroAnimations();
        }
        // Re-initialize project animations on projects page
        if (barba.history.current.namespace === 'projects') {
            initProjectAnimations();
        }
        // Re-initialize skills animations on skills page
        if (barba.history.current.namespace === 'skills') {
            initSkillsAnimations();
        }
        // Re-initialize contact animations on contact page
        if (barba.history.current.namespace === 'contact') {
             initContactAnimations(); // Ensure this function exists in contact-animations.js (or here)
        }
    });
    // ... داخل document.addEventListener('DOMContentLoaded', () => { ...

    // 🌟 1. متغيرات زر الهامبرغر 🌟
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');

    // 🌟 2. دالة تبديل حالة القائمة 🌟
    function toggleMenu() {
        hamburgerBtn.classList.toggle('is-active');
        navLinks.classList.toggle('nav-open');
        
        // منع التمرير على المحتوى الخلفي عند فتح القائمة
        if (navLinks.classList.contains('nav-open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    // 🌟 3. الاستماع لحدث الضغط على زر الهامبرغر 🌟
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', toggleMenu);
    }
    
    // 🌟 4. إغلاق القائمة عند الضغط على أي رابط داخلي 🌟
    // هذا مهم جداً لـ Barba.js
    const navItems = navLinks.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-open')) {
                // إغلاق القائمة بعد الضغط على الرابط
                toggleMenu(); 
                
                // ترك Barba.js يكمل عملية الانتقال للصفحة الجديدة
            }
        });
    });

// ... نهاية document.addEventListener('DOMContentLoaded', () => { ...

    // Initial load animations (for the first page load)
    // These functions should also be defined in their respective JS files
    if (document.querySelector('.homepage-content')) {
        initHeroAnimations();
    }
    if (document.querySelector('.projects-content')) {
        initProjectAnimations();
    }
    if (document.querySelector('.skills-content')) {
        initSkillsAnimations();
    }
    if (document.querySelector('.contact-content')) {
        initContactAnimations();
    }
});