/* ============================================
   SLATE Industries — Main Script
   ============================================ */

(function () {
    'use strict';

    // --- Navigation scroll effect ---
    const nav = document.getElementById('nav');

    function updateNavScroll() {
        nav.classList.toggle('scrolled', window.scrollY > 40);
    }

    window.addEventListener('scroll', updateNavScroll, { passive: true });
    updateNavScroll();

    // --- Mobile menu toggle ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    navToggle.addEventListener('click', function () {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
        document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on link click
    navMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // --- Active navigation link on scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateActiveLink() {
        var scrollY = window.scrollY + 120;

        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();

    // --- Scroll reveal animations ---
    var reveals = document.querySelectorAll('.reveal');

    function checkReveal() {
        var windowHeight = window.innerHeight;
        reveals.forEach(function (el) {
            var top = el.getBoundingClientRect().top;
            if (top < windowHeight - 80) {
                el.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkReveal, { passive: true });
    window.addEventListener('resize', checkReveal, { passive: true });
    // Initial check
    checkReveal();

    // --- Contact form mailto handling ---
    var form = document.getElementById('contact-form');

    form.addEventListener('submit', function (e) {
        e.preventDefault();

        var name = document.getElementById('name').value;
        var org = document.getElementById('organization').value;
        var email = document.getElementById('email').value;
        var subject = document.getElementById('subject').value;
        var message = document.getElementById('message').value;

        var body = 'Name: ' + name + '\n' +
                   'Organization: ' + org + '\n' +
                   'Email: ' + email + '\n\n' +
                   message;

        var mailto = 'mailto:info@slateindustries.us' +
                     '?subject=' + encodeURIComponent(subject) +
                     '&body=' + encodeURIComponent(body);

        window.location.href = mailto;
    });
})();