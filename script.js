/* ===== PrimeWeb Solutions — Premium JavaScript ===== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---------- Sticky Header ---------- */
    const header = document.getElementById('header');
    const onScroll = () => {
        header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Active Nav Link on Scroll ---------- */
    const sections = document.querySelectorAll('section[id], .hero');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a:not(.btn)');

    const updateActiveLink = () => {
        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 120;
            if (window.scrollY >= top) {
                current = sec.getAttribute('id') || 'home';
            }
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    };
    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();

    /* ---------- Mobile Navigation ---------- */
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    let menuOpen = false;

    const toggleMenu = () => {
        menuOpen = !menuOpen;
        mobileNav.classList.toggle('open', menuOpen);
        const spans = hamburger.querySelectorAll('span');
        if (menuOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = '';
            spans[1].style.opacity = '';
            spans[2].style.transform = '';
        }
    };

    hamburger.addEventListener('click', toggleMenu);

    // Close mobile nav on link click
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (menuOpen) toggleMenu();
        });
    });

    /* ---------- Scroll Reveal Animations ---------- */
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ---------- FAQ Accordion ---------- */
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            // Close all
            faqItems.forEach(i => {
                i.classList.remove('active');
                i.querySelector('.faq-answer').style.maxHeight = null;
            });
            // Open clicked if it was closed
            if (!isActive) {
                item.classList.add('active');
                const answer = item.querySelector('.faq-answer');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ---------- Contact Form → WhatsApp Redirect ---------- */
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const businessType = document.getElementById('businessType').value;
        const budget = document.getElementById('budget').value;
        const prefDate = document.getElementById('prefDate').value;
        const prefTime = document.getElementById('prefTime').value;
        const requirements = document.getElementById('requirements').value.trim();

        if (!name || !phone || !businessType) {
            alert('Please fill in all required fields (Name, Phone, Business Type).');
            return;
        }

        // Build WhatsApp message
        let message = `🌐 *New Demo Call Booking — PrimeWeb Solutions*\n\n`;
        message += `👤 *Name:* ${name}\n`;
        message += `📞 *Phone:* ${phone}\n`;
        if (email) message += `📧 *Email:* ${email}\n`;
        message += `🏢 *Business Type:* ${businessType}\n`;
        if (budget) message += `💰 *Package:* ${budget}\n`;
        if (prefDate) message += `📅 *Preferred Date:* ${prefDate}\n`;
        if (prefTime) message += `🕐 *Preferred Time:* ${prefTime}\n`;
        if (requirements) message += `📝 *Requirements:* ${requirements}\n`;
        message += `\n---\nSent from PrimeWeb Solutions website`;

        const whatsappUrl = `https://wa.me/919548941304?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');

        // Show success feedback
        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.textContent;
        btn.textContent = '✅ Redirecting to WhatsApp...';
        btn.style.background = '#25d366';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            contactForm.reset();
        }, 3000);
    });

    /* ---------- Smooth scroll for all anchor links ---------- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ---------- Set min date for booking to today ---------- */
    const dateInput = document.getElementById('prefDate');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }

});
