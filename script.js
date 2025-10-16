// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Hero video handling - Force video to play
const heroVideo = document.getElementById('heroVideo');
const heroImage = document.getElementById('heroImage');

if (heroVideo && heroImage) {
    // Hide image by default
    heroImage.style.display = 'none';

    // Force video to load and play
    heroVideo.load();

    // Multiple attempts to play the video
    const forcePlay = () => {
        const playPromise = heroVideo.play();

        if (playPromise !== undefined) {
            playPromise.then(() => {
                console.log('Video is playing');
                heroVideo.style.display = 'block';
                heroImage.style.display = 'none';
            }).catch((error) => {
                console.log('Autoplay prevented, trying again...', error);
                // Try again after a short delay
                setTimeout(forcePlay, 100);
            });
        }
    };

    // Try to play when video metadata is loaded
    heroVideo.addEventListener('loadedmetadata', () => {
        console.log('Video metadata loaded');
        forcePlay();
    });

    // Try to play when video can play
    heroVideo.addEventListener('canplay', () => {
        console.log('Video can play');
        forcePlay();
    });

    // Fallback: show image if video has error
    heroVideo.addEventListener('error', (e) => {
        console.log('Video error:', e);
        heroVideo.style.display = 'none';
        heroImage.style.display = 'block';
    });

    // Initial play attempt
    setTimeout(forcePlay, 500);

    // Also try to play when user interacts with page
    const playOnInteraction = () => {
        forcePlay();
        document.removeEventListener('click', playOnInteraction);
        document.removeEventListener('scroll', playOnInteraction);
        document.removeEventListener('touchstart', playOnInteraction);
    };

    document.addEventListener('click', playOnInteraction, { once: true });
    document.addEventListener('scroll', playOnInteraction, { once: true });
    document.addEventListener('touchstart', playOnInteraction, { once: true });
}

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections except hero
const sections = document.querySelectorAll('section:not(#home)');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(section);
});

// Observe service cards
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observe value items
const valueItems = document.querySelectorAll('.value-item');
valueItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
    observer.observe(item);
});

// Active nav link on scroll
const updateActiveLink = () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.style.color = '';
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.style.color = '#8B6F47';
                }
            });
        }
    });
};

window.addEventListener('scroll', updateActiveLink);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateActiveLink();
});