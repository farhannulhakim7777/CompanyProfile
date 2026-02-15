/* ===================================
   PT Farhan Sejahtera - JavaScript
   Corporate Website
   =================================== */

// ===================================
// Smooth Scroll & Navigation
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link based on scroll position
        updateActiveNavLink();
    });
    
    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    // Update active navigation link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // ===================================
    // Scroll Reveal Animations
    // ===================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    
    function checkReveal() {
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const windowHeight = window.innerHeight;
            
            if (elementTop < windowHeight - 100 && elementBottom > 0) {
                element.classList.add('active');
            }
        });
    }
    
    // Check on scroll
    window.addEventListener('scroll', checkReveal);
    
    // Check on load
    checkReveal();
    
    // ===================================
    // Testimonial Slider
    // ===================================
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.querySelectorAll('.dot');
    let currentTestimonial = 0;
    
    function showTestimonial(index) {
        // Remove active class from all cards
        testimonialCards.forEach(card => {
            card.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Add active class to current card and dot
        testimonialCards[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }
    
    function nextTestimonial() {
        let next = currentTestimonial + 1;
        if (next >= testimonialCards.length) {
            next = 0;
        }
        showTestimonial(next);
    }
    
    function prevTestimonial() {
        let prev = currentTestimonial - 1;
        if (prev < 0) {
            prev = testimonialCards.length - 1;
        }
        showTestimonial(prev);
    }
    
    // Event listeners for testimonial controls
    if (prevBtn) {
        prevBtn.addEventListener('click', prevTestimonial);
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextTestimonial);
    }
    
    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showTestimonial(index);
        });
    });
    
    // Auto-advance testimonials
    let testimonialInterval = setInterval(nextTestimonial, 5000);
    
    // Pause auto-advance on hover
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
        testimonialSlider.addEventListener('mouseenter', () => {
            clearInterval(testimonialInterval);
        });
        
        testimonialSlider.addEventListener('mouseleave', () => {
            testimonialInterval = setInterval(nextTestimonial, 5000);
        });
    }
    
    // ===================================
    // Contact Form Validation
    // ===================================
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const messageInput = document.getElementById('message');
    
    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');
    const formSuccess = document.getElementById('formSuccess');
    
    // Validation functions
    function validateName() {
        const nameValue = nameInput.value.trim();
        if (nameValue === '') {
            showError(nameError, 'Name is required');
            return false;
        } else if (nameValue.length < 2) {
            showError(nameError, 'Name must be at least 2 characters');
            return false;
        } else {
            hideError(nameError);
            return true;
        }
    }
    
    function validateEmail() {
        const emailValue = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (emailValue === '') {
            showError(emailError, 'Email is required');
            return false;
        } else if (!emailRegex.test(emailValue)) {
            showError(emailError, 'Please enter a valid email address');
            return false;
        } else {
            hideError(emailError);
            return true;
        }
    }
    
    function validateMessage() {
        const messageValue = messageInput.value.trim();
        if (messageValue === '') {
            showError(messageError, 'Message is required');
            return false;
        } else if (messageValue.length < 10) {
            showError(messageError, 'Message must be at least 10 characters');
            return false;
        } else {
            hideError(messageError);
            return true;
        }
    }
    
    function showError(element, message) {
        element.textContent = message;
        element.classList.add('show');
    }
    
    function hideError(element) {
        element.textContent = '';
        element.classList.remove('show');
    }
    
    // Real-time validation
    if (nameInput) {
        nameInput.addEventListener('blur', validateName);
        nameInput.addEventListener('input', () => {
            if (nameInput.value.trim() !== '') {
                validateName();
            }
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', validateEmail);
        emailInput.addEventListener('input', () => {
            if (emailInput.value.trim() !== '') {
                validateEmail();
            }
        });
    }
    
    if (messageInput) {
        messageInput.addEventListener('blur', validateMessage);
        messageInput.addEventListener('input', () => {
            if (messageInput.value.trim() !== '') {
                validateMessage();
            }
        });
    }
    
    // Form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate all fields
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isMessageValid = validateMessage();
            
            // If all validations pass
            if (isNameValid && isEmailValid && isMessageValid) {
                // Show success message
                formSuccess.classList.add('show');
                
                // Reset form
                contactForm.reset();
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccess.classList.remove('show');
                }, 5000);
                
                // In a real application, you would send the form data to a server here
                console.log('Form submitted successfully');
                console.log({
                    name: nameInput.value,
                    email: emailInput.value,
                    phone: phoneInput.value,
                    message: messageInput.value
                });
            }
        });
    }
    
    // ===================================
    // Performance Optimizations
    // ===================================
    
    // Debounce function for scroll events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // Optimized scroll handler
    const optimizedScrollHandler = debounce(() => {
        checkReveal();
    }, 50);
    
    window.addEventListener('scroll', optimizedScrollHandler);
    
    // ===================================
    // Loading Animation
    // ===================================
    window.addEventListener('load', function() {
        // Add fade-in effect to hero section
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.opacity = '0';
            heroContent.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                heroContent.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
                heroContent.style.opacity = '1';
                heroContent.style.transform = 'translateY(0)';
            }, 100);
        }
    });
    
    // ===================================
    // Prevent Console Errors
    // ===================================
    
    // Check for null elements before adding event listeners
    function safeAddEventListener(element, event, handler) {
        if (element) {
            element.addEventListener(event, handler);
        }
    }
    
    // ===================================
    // Accessibility Enhancements
    // ===================================
    
    // Keyboard navigation for testimonial slider
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevTestimonial();
        } else if (e.key === 'ArrowRight') {
            nextTestimonial();
        }
    });
    
    // Focus management for mobile menu
    const firstNavLink = navMenu.querySelector('.nav-link');
    const lastNavLink = navMenu.querySelectorAll('.nav-link')[navMenu.querySelectorAll('.nav-link').length - 1];
    
    navMenu.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstNavLink) {
                    e.preventDefault();
                    lastNavLink.focus();
                }
            } else {
                if (document.activeElement === lastNavLink) {
                    e.preventDefault();
                    firstNavLink.focus();
                }
            }
        }
        
        if (e.key === 'Escape') {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            hamburger.focus();
        }
    });
    
    // ===================================
    // Image Loading Optimization
    // ===================================
    
    // Lazy loading for images
    const images = document.querySelectorAll('img[data-src]');
    const imageOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px 50px 0px'
    };
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    }, imageOptions);
    
    images.forEach(img => imageObserver.observe(img));
    
    // ===================================
    // Console Message
    // ===================================
    console.log('%c PT Farhan Sejahtera ', 'background: #c8a24d; color: #000; font-size: 20px; font-weight: bold; padding: 10px;');
    console.log('%c Website loaded successfully! ', 'background: #1a1a1a; color: #c8a24d; font-size: 14px; padding: 5px;');
    
});

// ===================================
// External Click Handler for Mobile Menu
// ===================================
document.addEventListener('click', function(event) {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger && navMenu) {
        const isClickInsideNav = navMenu.contains(event.target);
        const isClickOnHamburger = hamburger.contains(event.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && navMenu.classList.contains('active')) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// ===================================
// Prevent Horizontal Scroll
// ===================================
function preventHorizontalScroll() {
    const scrollableElements = document.querySelectorAll('*');
    scrollableElements.forEach(element => {
        const overflowX = window.getComputedStyle(element).overflowX;
        if (overflowX === 'scroll' || overflowX === 'auto') {
            const hasHorizontalScroll = element.scrollWidth > element.clientWidth;
            if (!hasHorizontalScroll) {
                element.style.overflowX = 'hidden';
            }
        }
    });
}

// Run on load
window.addEventListener('load', preventHorizontalScroll);

// ===================================
// Browser Compatibility Check
// ===================================
function checkBrowserCompatibility() {
    // Check for CSS Grid support
    const supportsGrid = CSS.supports('display', 'grid');
    
    // Check for Intersection Observer support
    const supportsIntersectionObserver = 'IntersectionObserver' in window;
    
    if (!supportsGrid || !supportsIntersectionObserver) {
        console.warn('Your browser may not support all features of this website. Please consider updating to a modern browser.');
    }
}

checkBrowserCompatibility();