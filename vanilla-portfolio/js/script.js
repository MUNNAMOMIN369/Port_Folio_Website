/**
 * Portfolio Website - Main JavaScript File
 * Features: Smooth animations, scroll effects, form validation, theme toggle, cursor effects
 * Author: Sameer Momin
 * Version: 1.0
 */

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    console.log('Portfolio website loaded successfully');
    
    // Initialize all features
    initCursorEffect();
    initScrollProgress();
    initNavigation();
    initThemeToggle();
    initHamburgerMenu();
    initSmoothScroll();
    initScrollAnimations();
    initSkillBars();
    initContactForm();
    initBackToTop();
    initParallax();
    hidePageLoader();
});

// ==================== PAGE LOADER ====================
/**
 * Hide page loader after 2 seconds
 */
function hidePageLoader() {
    setTimeout(() => {
        const loader = document.querySelector('.page-loader');
        loader.style.animation = 'fadeOut 0.6s ease-in-out forwards';
    }, 1500);
}

// ==================== CURSOR EFFECTS ====================
/**
 * Custom cursor with glow effect
 */
function initCursorEffect() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower) return;
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Move cursor element to mouse position
        cursor.style.left = (mouseX - 4) + 'px';
        cursor.style.top = (mouseY - 4) + 'px';
    });
    
    // Animate cursor follower with delay
    function animateCursorFollower() {
        cursorX += (mouseX - cursorX) * 0.3;
        cursorY += (mouseY - cursorY) * 0.3;
        
        cursorFollower.style.left = (cursorX - 15) + 'px';
        cursorFollower.style.top = (cursorY - 15) + 'px';
        
        requestAnimationFrame(animateCursorFollower);
    }
    
    animateCursorFollower();
    
    // Add glow on hover over interactive elements
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .project-card, .skill-category');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.style.borderColor = 'var(--color-neon-pink)';
            cursor.style.boxShadow = '0 0 10px var(--color-neon-pink)';
            cursorFollower.style.borderColor = 'var(--color-neon-pink)';
            cursorFollower.style.boxShadow = '0 0 20px var(--color-neon-pink)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursor.style.borderColor = 'var(--color-neon-cyan)';
            cursor.style.boxShadow = '0 0 10px var(--color-neon-cyan)';
            cursorFollower.style.borderColor = 'var(--color-neon-purple)';
            cursorFollower.style.boxShadow = '0 0 20px var(--color-neon-purple)';
        });
    });
}

// ==================== SCROLL PROGRESS ====================
/**
 * Update scroll progress indicator
 */
function initScrollProgress() {
    const scrollProgress = document.querySelector('.scroll-progress');
    
    if (!scrollProgress) return;
    
    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / scrollHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

// ==================== NAVIGATION ====================
/**
 * Sticky navbar with scroll effect
 */
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==================== THEME TOGGLE ====================
/**
 * Toggle between dark and light themes
 */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    if (!themeToggle) return;
    
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
    
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-theme');
        
        if (body.classList.contains('light-theme')) {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
}

// ==================== HAMBURGER MENU ====================
/**
 * Mobile menu toggle
 */
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!hamburger || !navMenu) return;
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ==================== SMOOTH SCROLL ====================
/**
 * Smooth scrolling for anchor links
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

// ==================== SCROLL ANIMATIONS ====================
/**
 * Reveal elements on scroll using GSAP
 */
function initScrollAnimations() {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate section headers
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        });
    });
    
    // Animate skill categories
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((category, index) => {
        gsap.from(category, {
            scrollTrigger: {
                trigger: category,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            delay: index * 0.1,
            y: 30,
            opacity: 0,
            ease: 'power3.out'
        });
    });
    
    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            delay: index * 0.15,
            y: 40,
            opacity: 0,
            ease: 'back.out'
        });
    });
    
    // Animate certificate cards
    const certificateCards = document.querySelectorAll('.certificate-card');
    certificateCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 0.7,
            delay: index * 0.1,
            scale: 0.8,
            opacity: 0,
            ease: 'elastic.out'
        });
    });
    
    // Animate achievement cards
    const achievementCards = document.querySelectorAll('.achievement-card');
    achievementCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            delay: index * 0.15,
            rotationY: 90,
            opacity: 0,
            ease: 'back.out'
        });
    });
    
    // Animate contact items
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            duration: 0.7,
            delay: index * 0.1,
            x: -50,
            opacity: 0,
            ease: 'power2.out'
        });
    });
    
    // Animate stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            duration: 0.8,
            delay: index * 0.1,
            scale: 0.5,
            opacity: 0,
            ease: 'back.out'
        });
    });
}

// ==================== SKILL BARS ANIMATION ====================
/**
 * Animate skill progress bars on scroll
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    skillBars.forEach(bar => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const targetWidth = bar.style.width;
                    bar.style.width = '0';
                    
                    setTimeout(() => {
                        bar.style.transition = 'width 1.5s ease-out';
                        bar.style.width = targetWidth;
                    }, 100);
                    
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(bar);
    });
}

// ==================== CONTACT FORM ====================
/**
 * Handle contact form submission and validation
 */
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Reset errors
        clearFormErrors();
        
        // Validate form
        let isValid = true;
        
        if (!name) {
            showFormError('nameError', 'Name is required');
            isValid = false;
        } else if (name.length < 2) {
            showFormError('nameError', 'Name must be at least 2 characters');
            isValid = false;
        }
        
        if (!email) {
            showFormError('emailError', 'Email is required');
            isValid = false;
        } else if (!isValidEmail(email)) {
            showFormError('emailError', 'Please enter a valid email');
            isValid = false;
        }
        
        if (!subject) {
            showFormError('subjectError', 'Subject is required');
            isValid = false;
        } else if (subject.length < 5) {
            showFormError('subjectError', 'Subject must be at least 5 characters');
            isValid = false;
        }
        
        if (!message) {
            showFormError('messageError', 'Message is required');
            isValid = false;
        } else if (message.length < 10) {
            showFormError('messageError', 'Message must be at least 10 characters');
            isValid = false;
        }
        
        if (isValid) {
            // Simulate form submission
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
            
            // In a real application, you would send the data to a server
            setTimeout(() => {
                submitBtn.innerHTML = '<span>Message Sent!</span><i class="fas fa-check"></i>';
                submitBtn.style.background = 'linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)';
                
                // Reset form
                contactForm.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                }, 3000);
                
                // Show success message
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            }, 1500);
        }
    });
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show form error message
 */
function showFormError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Clear all form errors
 */
function clearFormErrors() {
    const errors = document.querySelectorAll('.form-error');
    errors.forEach(error => {
        error.textContent = '';
        error.classList.remove('show');
    });
}

/**
 * Show notification message
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, var(--color-neon-blue) 0%, var(--color-neon-cyan) 100%);
        color: var(--color-bg-primary);
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(0, 212, 255, 0.3);
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// ==================== BACK TO TOP BUTTON ====================
/**
 * Show/hide back to top button and handle scroll
 */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ==================== PARALLAX EFFECT ====================
/**
 * Parallax scrolling effect for hero section
 */
function initParallax() {
    const heroSection = document.querySelector('.hero');
    
    if (!heroSection) return;
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        // Only apply parallax when hero is visible
        if (scrollY < window.innerHeight) {
            heroSection.style.backgroundPosition = `0 ${scrollY * 0.5}px`;
        }
    });
}

// ==================== KEYBOARD NAVIGATION ====================
/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.querySelector('.nav-menu');
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
    
    // Slash key to focus search (Future feature)
    if (e.key === '/' && e.ctrlKey) {
        e.preventDefault();
        // Focus search input when available
    }
});

// ==================== PERFORMANCE OPTIMIZATION ====================
/**
 * Lazy load images and optimize performance
 */
window.addEventListener('load', () => {
    // Optimize images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.loading = 'lazy';
    });
    
    // Remove page loader
    setTimeout(() => {
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.pointerEvents = 'none';
        }
    }, 2500);
});

// ==================== ANIMATION HELPER ====================
/**
 * Add animation to elements
 */
function animateElement(element, animation, duration = 0.6) {
    return new Promise((resolve) => {
        element.style.animation = `${animation} ${duration}s ease-out`;
        setTimeout(() => {
            element.style.animation = '';
            resolve();
        }, duration * 1000);
    });
}

// ==================== CONSOLE LOG ====================
console.log('%cSameer Momin Portfolio', 'font-size: 24px; color: #00d4ff; font-weight: bold;');
console.log('%cBuilt with HTML5, CSS3, JavaScript & GSAP', 'font-size: 12px; color: #b366ff;');
