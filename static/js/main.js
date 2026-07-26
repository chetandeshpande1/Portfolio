document.addEventListener('DOMContentLoaded', () => {
    const typedText = document.getElementById('typed-text');
    const words = ['Software Developer', 'Web Developer', 'Web Enthusiast', 'Django Developer'];
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const typeEffect = () => {
        if (!typedText) return;
        const current = words[wordIndex];
        typedText.textContent = current.slice(0, charIndex);

        if (!deleting && charIndex < current.length) {
            charIndex += 1;
        } else if (deleting && charIndex > 0) {
            charIndex -= 1;
        } else {
            deleting = !deleting;
            if (!deleting) {
                wordIndex = (wordIndex + 1) % words.length;
            }
        }

        const speed = deleting ? 70 : 100;
        setTimeout(typeEffect, speed);
    };

    typeEffect();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('[data-animate]').forEach((element) => observer.observe(element));

    const links = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = Array.from(document.querySelectorAll('section[id]'));

    const setActiveLink = () => {
        let current = sections[0]?.id;
        sections.forEach((section) => {
            const top = section.offsetTop - 120;
            if (window.scrollY >= top) {
                current = section.id;
            }
        });
        links.forEach((link) => {
            const hash = link.getAttribute('href')?.replace('#', '');
            link.classList.toggle('active', hash === current);
        });
    };

    window.addEventListener('scroll', setActiveLink);
    setActiveLink();

    const SERVICE_ID = "service_711k0oj";
    const TEMPLATE_ID = "template_bnapzt7";
    const PUBLIC_KEY = "aLtGvu4RETrMbw-mp";

    const contactForm = document.getElementById('contactForm');
    const contactAlert = document.getElementById('contactAlert');
    const contactSubmit = document.getElementById('contactSubmit');
    const contactFields = [
        document.getElementById('contactName'),
        document.getElementById('contactEmail'),
        document.getElementById('contactSubject'),
        document.getElementById('contactMessage'),
    ];

    if (contactForm) {
        if (window.emailjs) {
            emailjs.init(PUBLIC_KEY);
        }

        const formatCurrentTime = () => {
            const now = new Date();
            return now.toLocaleString('en-US', {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            });
        };

        const setFormDisabled = (disabled) => {
            contactFields.forEach((field) => {
                field.disabled = disabled;
            });
            contactSubmit.disabled = disabled;
        };

        const showAlert = (type, title, message) => {
            contactAlert.innerHTML = `
                <div class="alert alert-${type} alert-dismissible fade show rounded-4" role="alert">
                    <strong>${title}</strong> ${message}
                    <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
                </div>
            `;
        };

        const resetSubmitButton = () => {
            contactSubmit.innerHTML = 'Send Message';
            contactSubmit.classList.remove('disabled');
        };

        const setSubmittingState = (sending) => {
            if (sending) {
                contactSubmit.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
            } else {
                resetSubmitButton();
            }
            setFormDisabled(sending);
        };

        const clearForm = () => {
            contactForm.reset();
            contactForm.classList.remove('was-validated');
        };

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            event.stopPropagation();
            contactAlert.innerHTML = '';

            const emailValid = contactForm.checkValidity();
            contactForm.classList.add('was-validated');
            if (!emailValid) {
                showAlert('danger', '❌ Validation error.', 'Please fix the form fields and try again.');
                return;
            }

            const templateParams = {
                name: contactFields[0].value.trim(),
                email: contactFields[1].value.trim(),
                subject: contactFields[2].value.trim(),
                message: contactFields[3].value.trim(),
                time: formatCurrentTime(),
            };

            if (!window.emailjs) {
                showAlert('danger', '❌ EmailJS unavailable.', 'Email delivery is not configured yet.');
                return;
            }

            setSubmittingState(true);

            emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
                .then(() => {
                    showAlert('success', '✅ Thank you!', 'Your message has been sent successfully. I\'ll get back to you soon.');
                    clearForm();
                })
                .catch(() => {
                    showAlert('danger', '❌ Failed to send message.', 'Please try again later.');
                })
                .finally(() => {
                    setSubmittingState(false);
                });
        });
    }
});
