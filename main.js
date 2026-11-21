/* ============================================================
   SHEBA CENTRE — MAIN SCRIPT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ===== HEADER SCROLL EFFECT ===== */
    const header = document.getElementById('header');

    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // run on load

    /* ===== MOBILE MENU TOGGLE ===== */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('open');
    });

    // Close menu when a nav link is clicked
    document.querySelectorAll('.nav-link, .nav-cta').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    /* ===== ACTIVE NAV LINK ON SCROLL ===== */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const highlightNav = () => {
        const scrollY = window.scrollY + 120;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    };

    window.addEventListener('scroll', highlightNav);
    highlightNav();

    /* ===== SCROLL REVEAL ANIMATION ===== */
    const revealElements = document.querySelectorAll(
        '.section-head, .facility-card, .service-card, .review-card, .about-content, .about-media'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));
});

    /* ===== BOOKING FORM VALIDATION & SUBMISSION ===== */
    const bookingForm = document.getElementById('bookingForm');
    const formNote = document.getElementById('formNote');

    if (bookingForm) {
        const requiredFields = bookingForm.querySelectorAll('[required]');
        const submitBtn = bookingForm.querySelector('.form-submit');
        const originalBtnText = submitBtn.innerHTML;

        // Clear invalid state as the user corrects a field
        requiredFields.forEach(field => {
            field.addEventListener('input', () => {
                if (field.value.trim() !== '') {
                    field.classList.remove('invalid');
                }
            });
        });

        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            let isValid = true;
            let firstInvalid = null;

            // --- Client-side validation ---
            requiredFields.forEach(field => {
                const value = field.value.trim();

                if (value === '') {
                    field.classList.add('invalid');
                    isValid = false;
                    if (!firstInvalid) firstInvalid = field;
                    return;
                }

                if (field.type === 'email') {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(value)) {
                        field.classList.add('invalid');
                        isValid = false;
                        if (!firstInvalid) firstInvalid = field;
                    }
                }

                if (field.type === 'tel') {
                    const phonePattern = /^[+]?[\d\s\-()]{7,}$/;
                    if (!phonePattern.test(value)) {
                        field.classList.add('invalid');
                        isValid = false;
                        if (!firstInvalid) firstInvalid = field;
                    }
                }
            });

            if (!isValid) {
                formNote.textContent = 'Please correct the highlighted fields.';
                formNote.className = 'form-note error';
                if (firstInvalid) firstInvalid.focus();
                return;
            }

            // --- Network Submission to Formspree ---
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';
            formNote.textContent = '';
            formNote.className = 'form-note';

            try {
                const formData = new FormData(bookingForm);
                
                const response = await fetch(bookingForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });

                if (response.ok) {
                    // Success
                    formNote.textContent = 'Thank you! Your booking request has been sent. We will respond within one business day.';
                    formNote.className = 'form-note success';
                    bookingForm.reset();
                } else {
                    // Server error (e.g., Formspree is down)
                    const data = await response.json();
                    if (data.errors) {
                        formNote.textContent = data.errors.map(error => error.message).join(", ");
                    } else {
                        formNote.textContent = 'Oops! There was a problem submitting your form.';
                    }
                    formNote.className = 'form-note error';
                }
            } catch (error) {
                // Network error (e.g., user lost internet connection)
                formNote.textContent = 'Network error. Please check your connection and try again.';
                formNote.className = 'form-note error';
            } finally {
                // Restore button state regardless of success or failure
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        });
    }

        /* ===== DYNAMIC YEAR ===== */
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* ===== BACK TO TOP BUTTON ===== */
    const backToTop = document.getElementById('backToTop');

    if (backToTop) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        });

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }