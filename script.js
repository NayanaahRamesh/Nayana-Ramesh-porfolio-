document.addEventListener('DOMContentLoaded', () => {
    // 1. Global Mouse Glow Tracking
    const root = document.documentElement;
    document.addEventListener('mousemove', (e) => {
        root.style.setProperty('--mouse-x', `${e.clientX}px`);
        root.style.setProperty('--mouse-y', `${e.clientY}px`);
    });

    // 2. Navigation active link handling
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Only run scroll spy if we're on the index page and sections exist
        const isIndex = window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname.endsWith('/');

        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= (sectionTop - 300)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.classList.remove('active');

            if (isIndex && href.startsWith('#') && href.includes(current)) {
                link.classList.add('active');
            } else if (!href.startsWith('#') && window.location.pathname.includes(href)) {
                link.classList.add('active');
            }
        });

        // Update Scroll Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        const progressBar = document.getElementById('scroll-progress');
        if (progressBar) progressBar.style.width = scrolled + "%";
    });

    // 3. Reveal animations on scroll
    const revealOnScroll = () => {
        const reveals = document.querySelectorAll('.slide-up');
        const titles = document.querySelectorAll('.section-title');

        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('visible');
            }
        });

        titles.forEach(title => {
            const windowHeight = window.innerHeight;
            const elementTop = title.getBoundingClientRect().top;
            if (elementTop < windowHeight - 50) {
                title.classList.add('reveal');
            }
        });

        // Trigger Bar Animations
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => {
            const windowHeight = window.innerHeight;
            const elementTop = bar.getBoundingClientRect().top;
            if (elementTop < windowHeight - 50) {
                bar.classList.add('animate');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // 4. 3D Tilt Effect for Cards
    const cards = document.querySelectorAll('.skill-category, .service-card, .featured-project');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element
            const y = e.clientY - rect.top;  // y position within the element

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Calculate rotation (max 10 degrees)
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });

    // 5. Magnetic Effect for Buttons
    const magneticElements = document.querySelectorAll('.magnetic');

    magneticElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Move higher than normal for magnetic feel
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transform = 'translate(0px, 0px)';
        });
    });

    // 6. Premium Form Submission Animation
    const contactForms = document.querySelectorAll('.contact-form');
    contactForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');

            // Morph Button to Loading Bar
            btn.classList.add('btn-loading');
            btn.innerText = "";

            // Submit via AJAX for Netlify
            const formData = new FormData(form);
            fetch("/", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams(formData).toString(),
            })
                .then(() => {
                    form.style.display = 'none';

                    // Show Success Message
                    let successMsg = form.parentElement.querySelector('.success-message');
                    if (!successMsg) {
                        successMsg = document.createElement('div');
                        successMsg.className = 'success-message';
                        successMsg.innerHTML = `
                        <h3>Thank you!</h3>
                        <p>I’ll get back to you soon.</p>
                    `;
                        form.parentElement.appendChild(successMsg);
                    }
                    successMsg.style.display = 'block';
                })
                .catch((error) => {
                    btn.classList.remove('btn-loading');
                    btn.innerText = "Send Message";
                    alert("Oops! There was an error sending your message. Please try again.");
                });
        });
    });
});
