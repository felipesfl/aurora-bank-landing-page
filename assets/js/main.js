// JS - Slides 
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-arrow');
    const nextBtn = document.querySelector('.next-arrow');
    
    let currentSlide = 0;
    const slideIntervalTime = 5000; 
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        slides[currentSlide].classList.add('active');
        if (dots[currentSlide]) {
            dots[currentSlide].classList.add('active');
        }
    }

    function nextSlide() {
        showSlide(currentSlide + 1);
    }

    function prevSlide() {
        showSlide(currentSlide - 1);
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            resetTimer();
        });
    });

    function startTimer() {
        slideInterval = setInterval(nextSlide, slideIntervalTime);
    }

    function resetTimer() {
        clearInterval(slideInterval);
        startTimer();
    }

    startTimer();
});

/* JS - Menu */
const mobileToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const dropdowns = document.querySelectorAll('.dropdown');

// Abre e fecha o menu hambúrguer
if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        mobileToggle.classList.toggle('active', isOpen);
        mobileToggle.setAttribute('aria-expanded', isOpen);
    });
}

dropdowns.forEach((dropdown) => {
    const btn = dropdown.querySelector('.dropdown-btn');
    btn.addEventListener('click', (e) => {
        e.stopPropagation();

    
        dropdowns.forEach((item) => {
            if (item !== dropdown) {
                item.classList.remove('active');
                item.querySelector('.dropdown-btn').setAttribute('aria-expanded', 'false');
            }
        });

        const isActive = dropdown.classList.toggle('active');
        btn.setAttribute('aria-expanded', isActive);
    });
});

document.addEventListener('click', () => {
    dropdowns.forEach((dropdown) => {
        dropdown.classList.remove('active');
        dropdown.querySelector('.dropdown-btn').setAttribute('aria-expanded', 'false');
    });
});

document.querySelectorAll('.dropdown-menu a').forEach((link) => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            mobileToggle.classList.remove('active');
            mobileToggle.setAttribute('aria-expanded', 'false');
        }
    });
});