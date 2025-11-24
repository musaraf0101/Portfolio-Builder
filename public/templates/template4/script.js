// Mobile Menu Toggle
const menuIcon = document.querySelector('.menu-icon');
const navLinks = document.querySelector('.nav-links');

menuIcon.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const icon = menuIcon.querySelector('i');
    if (navLinks.classList.contains('open')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = menuIcon.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section[id]');
const navLinksArray = document.querySelectorAll('.nav-link');

function highlightNav() {
    const scrollPos = window.scrollY + 200;

    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinksArray.forEach((link) => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav);

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') {
            e.preventDefault();
            return;
        }
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Animation Observer
const scrollAnimateElements = document.querySelectorAll('.scroll-animate');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            scrollObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

scrollAnimateElements.forEach(el => scrollObserver.observe(el));

// Projects Carousel
let currentSlide = 0;
let visibleProjects = 3;

function updateVisibleProjects() {
    if (window.innerWidth < 600) {
        visibleProjects = 1;
    } else if (window.innerWidth < 1024) {
        visibleProjects = 2;
    } else {
        visibleProjects = 3;
    }
}

updateVisibleProjects();
window.addEventListener('resize', updateVisibleProjects);

const projectsContainer = document.querySelector('.projects-container');
const leftArrow = document.querySelector('.arrow.left');
const rightArrow = document.querySelector('.arrow.right');
const dotsContainer = document.querySelector('.dots-container');

function updateCarousel() {
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    
    if (projectsContainer) {
        projectsContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function createDots() {
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    
    if (dotsContainer) {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => {
                currentSlide = i;
                updateCarousel();
            });
            dotsContainer.appendChild(dot);
        }
    }
}

if (leftArrow) {
    leftArrow.addEventListener('click', () => {
        const slides = document.querySelectorAll('.slide');
        if (currentSlide > 0) {
            currentSlide--;
            updateCarousel();
        }
    });
}

if (rightArrow) {
    rightArrow.addEventListener('click', () => {
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;
        if (currentSlide < totalSlides - 1) {
            currentSlide++;
            updateCarousel();
        }
    });
}

// Initialize carousel
window.addEventListener('load', () => {
    createDots();
    updateCarousel();
    highlightNav();
});

// Console welcome message
console.log('%c👋 Welcome to my Portfolio!', 'color: #ff4081; font-size: 20px; font-weight: bold;');
console.log('%cFeel free to explore!', 'color: #b821d6; font-size: 14px;');
