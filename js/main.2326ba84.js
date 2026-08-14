document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Toggle
    const burgerBtn = document.getElementById('burger-btn');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            burgerBtn.classList.toggle('active');
        });

        // Close nav on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('open');
                burgerBtn.classList.remove('active');
            });
        });
    }

    // Menu Category Filter System
    const categoryTabs = document.querySelectorAll('.cat-tab');
    const menuBlocks = document.querySelectorAll('.menu-category-block');

    categoryTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs
            categoryTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            tab.classList.add('active');

            const selectedCat = tab.getAttribute('data-category');

            menuBlocks.forEach(block => {
                if (selectedCat === 'all') {
                    block.style.display = 'block';
                } else {
                    const blockCat = block.getAttribute('data-cat');
                    if (blockCat === selectedCat) {
                        block.style.display = 'block';
                    } else {
                        block.style.display = 'none';
                    }
                }
            });
        });
    });

    // Header scroll background opacity tweak
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // Smooth Scroll Anchor polyfill check
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});