document.addEventListener('DOMContentLoaded', () => {

    // 1. Set current year in footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            
            // Handle icon change (List -> X)
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('ph-list');
                icon.classList.add('ph-x');
            } else {
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            }
        });

        // Close mobile menu when a link is clicked
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('ph-x');
                icon.classList.add('ph-list');
            });
        });
    }

    // 4. Scroll Animation (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in-up');
    
    // Check if the browser supports IntersectionObserver
    if ('IntersectionObserver' in window) {
        const appearOptions = {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        };

        const appearOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                } else {
                    entry.target.classList.add('appear');
                    observer.unobserve(entry.target);
                }
            });
        }, appearOptions);

        fadeElements.forEach(el => {
            appearOnScroll.observe(el);
        });
    } else {
        // Fallback for older browsers
        fadeElements.forEach(el => {
            el.classList.add('appear');
        });
    }

// Portfolio lightbox functionality
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxClose = document.getElementById('lightboxClose');
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    const portfolioDetailBtns = document.querySelectorAll('.portfolio-detail-btn');

    const openPortfolioLightbox = (card) => {
        if (!card) return;
        const path = card.dataset.previewPath;
        if (!path) return;

        const imgSrc = `${path}/screen.png`;
        const title = card.querySelector('.portfolio-title').textContent;
        const category = card.querySelector('.portfolio-category').textContent;

        lightboxImg.src = imgSrc;
        lightboxTitle.textContent = title;
        lightboxCategory.textContent = category;
        lightboxModal.classList.add('active');
    };

    // Open lightbox from card click
    portfolioCards.forEach(card => {
        card.addEventListener('click', () => {
            openPortfolioLightbox(card);
        });
    });

    portfolioDetailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const card = btn.closest('.portfolio-card');
            openPortfolioLightbox(card);
        });
    });

    // Close lightbox
    lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('active');
    });

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('active');
        }
    });

    // ESC key close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
            lightboxModal.classList.remove('active');
        }
    });

    // 5. Portfolio Tabs (legacy - no tabs used)
    const tabs = document.querySelectorAll('.portfolio-tab');
    const cards = document.querySelectorAll('.portfolio-card');

    if (tabs.length > 0 && cards.length > 0) {
        // Init: Show only cards of active tab
        const activeFilter = document.querySelector('.portfolio-tab.active').getAttribute('data-filter');
        cards.forEach(card => {
            if (card.getAttribute('data-category') === activeFilter || activeFilter === 'all') {
                card.classList.remove('hide');
            } else {
                card.classList.add('hide');
            }
        });

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                const filter = tab.getAttribute('data-filter');

                cards.forEach(card => {
                    if (card.getAttribute('data-category') === filter || filter === 'all') {
                        card.classList.remove('hide');
                        // Optional: Reset animation state so it plays again smoothly
                        card.classList.remove('appear');
                        setTimeout(() => card.classList.add('appear'), 50);
                    } else {
                        card.classList.add('hide');
                    }
                });
            });
        });
    }
});
