/**
 * ==============================================
 * PORTFOLIO TEMPLATE - JAVASCRIPT FUNCTIONALITY
 * ==============================================
 * Includes theme toggle, mobile menu, form handling, and animations
 */

// ========== THEME TOGGLE FUNCTIONALITY ==========
/**
 * Initialize theme from localStorage or system preference
 * Manages dark/light mode switching with smooth transitions
 */
class ThemeManager {
    constructor() {
        this.themeToggleBtn = document.getElementById('themeToggle');
        this.htmlElement = document.documentElement;
        this.storageKey = 'portfolio-theme';
        this.initTheme();
        this.attachEventListeners();
    }

    /**
     * Initialize theme based on saved preference or system preference
     */
    initTheme() {
        const savedTheme = localStorage.getItem(this.storageKey);

        if (savedTheme) {
            this.setTheme(savedTheme);
        } else {
            // Check system preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.setTheme(prefersDark ? 'dark' : 'light');
        }
    }

    /**
     * Set theme and update DOM
     * @param {string} theme - 'light' or 'dark'
     */
    setTheme(theme) {
        this.htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem(this.storageKey, theme);
    }

    /**
     * Toggle between light and dark theme
     */
    toggleTheme() {
        const currentTheme = this.htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    /**
     * Attach click event to theme toggle button
     */
    attachEventListeners() {
        this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());
    }
}

// ========== MOBILE MENU FUNCTIONALITY ==========
/**
 * Handles mobile navigation menu
 * Includes hamburger menu toggle and smooth closing
 */
class MobileMenu {
    constructor() {
        this.navToggle = document.getElementById('navToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.attachEventListeners();
    }

    /**
     * Toggle mobile menu visibility
     */
    toggleMenu() {
        this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
    }

    /**
     * Close mobile menu
     */
    closeMenu() {
        this.navToggle.classList.remove('active');
        this.navMenu.classList.remove('active');
    }

    /**
     * Attach event listeners for mobile menu
     */
    attachEventListeners() {
        // Toggle menu on hamburger button click
        this.navToggle.addEventListener('click', () => this.toggleMenu());

        // Close menu when nav link is clicked
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Close menu when clicking outside
        document.addEventListener('click', (event) => {
            if (!event.target.closest('.nav-container')) {
                this.closeMenu();
            }
        });
    }
}

// ========== CONTACT FORM FUNCTIONALITY ==========
/**
 * Handles contact form submission and validation
 */
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.formMessage = document.getElementById('formMessage');
        if (this.form) {
            this.attachEventListeners();
        }
    }

    /**
     * Validate form inputs
     * @returns {boolean} True if all inputs are valid
     */
    validateForm() {
        const inputs = this.form.querySelectorAll('input, textarea');
        let isValid = true;

        inputs.forEach(input => {
            if (input.type === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                }
            } else if (input.value.trim() === '') {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Display form message
     * @param {string} message - Message to display
     * @param {string} type - 'success' or 'error'
     */
    showMessage(message, type) {
        this.formMessage.textContent = message;
        this.formMessage.className = `form-message ${type}`;
    }

    /**
     * Clear form message
     */
    clearMessage() {
        this.formMessage.textContent = '';
        this.formMessage.className = 'form-message';
    }

    /**
     * Reset form fields
     */
    resetForm() {
        this.form.reset();
    }

    /**
     * Attach form submission event
     */
    attachEventListeners() {
        this.form.addEventListener('submit', (event) => {
            event.preventDefault();

            this.clearMessage();

            if (!this.validateForm()) {
                this.showMessage('Please fill in all fields with valid information.', 'error');
                return;
            }

            // Simulate form submission
            const submitBtn = this.form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate network request (replace with actual API call)
            setTimeout(() => {
                this.showMessage(
                    'Thank you! Your message has been sent successfully. I\'ll get back to you soon.',
                    'success'
                );
                this.resetForm();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }
}

// ========== SMOOTH SCROLLING ==========
/**
 * Add smooth scrolling behavior to the page
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========== NAVBAR SCROLL SHADOW ==========
/**
 * Add shadow to navbar when page is scrolled
 */
function initNavbarScrollEffect() {
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
}

// ========== PROGRESS BAR ANIMATION ==========
/**
 * Animate progress bars when they enter viewport
 */
function initProgressBars() {
    const progressBars = document.querySelectorAll('.progress');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.parentElement.getAttribute('data-progress') || 
                             entry.target.style.width || '100%';
                entry.target.style.setProperty('--progress', width);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        if (!bar.style.width) {
            const parentWidth = bar.parentElement.getAttribute('data-progress') || '100%';
            bar.style.width = parentWidth;
        }
        observer.observe(bar);
    });
}

// ========== INITIALIZE AOS (ANIMATE ON SCROLL) ==========
/**
 * Initialize AOS library for scroll animations
 */
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            offset: 100,
            easing: 'ease-in-out'
        });
    }
}

// ========== ACTIVE NAV LINK ==========
/**
 * Highlight active navigation link based on current scroll position
 */
function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    function highlightActiveLink() {
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === currentSection) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', highlightActiveLink);
}

// ========== MAIN INITIALIZATION ==========
/**
 * Initialize all features when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme manager
    new ThemeManager();

    // Initialize mobile menu
    new MobileMenu();

    // Initialize contact form
    new ContactForm();

    // Initialize other features
    initSmoothScroll();
    initNavbarScrollEffect();
    initProgressBars();
    initAOS();
    initActiveNavLink();

    // Add loading animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

// ========== ERROR HANDLING ==========
/**
 * Log errors to console for debugging
 */
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

// ========== UTILITY FUNCTIONS ==========
/**
 * Debounce function for performance optimization
 * @param {function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {function} Debounced function
 */
function debounce(func, delay) {
    let timerId;
    return function (...args) {
        clearTimeout(timerId);
        timerId = setTimeout(() => func(...args), delay);
    };
}

/**
 * Check if element is in viewport
 * @param {element} element - DOM element to check
 * @returns {boolean} True if element is in viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
