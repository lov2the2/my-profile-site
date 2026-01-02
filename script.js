// junseokh Profile Site - Interactive Scripts

// Smooth Scroll for Navigation Links
document.addEventListener('DOMContentLoaded', function() {

    // Smooth Scroll
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Animation for Sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections for fade-in animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in-scroll');
        observer.observe(section);
    });

    // Active Navigation Link Highlight
    window.addEventListener('scroll', function() {
        let current = '';
        const sections = document.querySelectorAll('section');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.classList.remove('text-white');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('text-white');
            }
        });
    });

    // Navbar Background on Scroll
    const navbar = document.querySelector('nav');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
    });

    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('#home');

        if (heroSection && scrolled < window.innerHeight) {
            heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroSection.style.opacity = 1 - (scrolled / window.innerHeight);
        }
    });

    // Add typing effect to hero title (optional)
    const heroTitle = document.querySelector('#home h1');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        heroTitle.style.opacity = '1';

        let index = 0;
        function typeWriter() {
            if (index < text.length) {
                heroTitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 50);
            }
        }

        // Start typing after a short delay
        setTimeout(typeWriter, 500);
    }

    // Add hover effect to skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Spider-Man Easter Egg - Click on spider logo
    const spiderLogo = document.querySelector('#spiderman-logo');
    let clickCount = 0;

    if (spiderLogo) {
        spiderLogo.addEventListener('click', function() {
            clickCount++;

            // Add rotation effect to logo
            this.style.transform = 'rotate(360deg) scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'rotate(0deg) scale(1)';
            }, 500);

            // Create web effect
            const web = document.createElement('div');
            web.textContent = '🕸️';
            web.style.position = 'fixed';
            web.style.fontSize = '3rem';
            web.style.left = Math.random() * window.innerWidth + 'px';
            web.style.top = Math.random() * window.innerHeight + 'px';
            web.style.opacity = '0';
            web.style.transition = 'all 1s ease-out';
            web.style.pointerEvents = 'none';
            web.style.zIndex = '9999';

            document.body.appendChild(web);

            setTimeout(() => {
                web.style.opacity = '1';
                web.style.transform = 'scale(2) rotate(360deg)';
            }, 10);

            setTimeout(() => {
                web.style.opacity = '0';
            }, 1000);

            setTimeout(() => {
                web.remove();
            }, 2000);

            // Special message after 3 clicks
            if (clickCount === 3) {
                alert('🕷️ With great power comes great responsibility! 🕸️');
                clickCount = 0;
            }
        });
    }

    // Add smooth reveal animation to timeline cards
    const timelineCards = document.querySelectorAll('.timeline-card');
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.1 });

    timelineCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-30px)';
        card.style.transition = 'all 0.6s ease-out';
        timelineObserver.observe(card);
    });

    // Console Easter Egg
    console.log('%c🕷️ Spider-Man Fan Detected! 🕸️', 'color: #e23636; font-size: 20px; font-weight: bold;');
    console.log('%cWelcome to junseokh\'s profile!', 'color: #9ca3af; font-size: 14px;');
    console.log('%cSystem Engineer | OnPrem OS 관리', 'color: #6b7280; font-size: 12px;');
});

// Add loading animation
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// Keyboard Navigation (Arrow keys for sections)
document.addEventListener('keydown', function(e) {
    const sections = Array.from(document.querySelectorAll('section'));
    const currentSection = sections.findIndex(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 150 && rect.bottom >= 150;
    });

    if (e.key === 'ArrowDown' && currentSection < sections.length - 1) {
        e.preventDefault();
        sections[currentSection + 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (e.key === 'ArrowUp' && currentSection > 0) {
        e.preventDefault();
        sections[currentSection - 1].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});
