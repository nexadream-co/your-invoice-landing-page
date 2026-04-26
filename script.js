/* =========================================================
   Your Invoice — Landing Page Interactions
   - Sticky/elevated navbar on scroll
   - Mobile menu toggle
   - Smooth scroll reveal via IntersectionObserver
   - Auto-close mobile menu on anchor click
   - Footer year auto-update
   ========================================================= */

(function () {
    'use strict';

    const $ = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

    /* ---------- Navbar elevation on scroll ---------- */
    const navbar = $('#navbar');
    const onScroll = () => {
        if (!navbar) return;
        navbar.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Mobile menu toggle ---------- */
    const menuBtn = $('#menu-btn');
    const mobileMenu = $('#mobile-menu');

    if (menuBtn && mobileMenu) {
        const toggleMenu = (forceClose = false) => {
            const isHidden = forceClose ? true : !mobileMenu.classList.contains('hidden');
            mobileMenu.classList.toggle('hidden', isHidden);
            menuBtn.setAttribute('aria-expanded', String(!isHidden));
        };

        menuBtn.addEventListener('click', () => toggleMenu());

        // Close on link click
        $$('a', mobileMenu).forEach(link => {
            link.addEventListener('click', () => toggleMenu(true));
        });
    }

    /* ---------- Scroll reveal ---------- */
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window && reveals.length) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px',
        });
        reveals.forEach(el => observer.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('is-visible'));
    }

    /* ---------- Footer year ---------- */
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
