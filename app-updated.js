// Contact form functionality removed - replaced with direct resume download
// The contact section now features a direct download link for the resume

// Portfolio Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav__link');

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link highlighting
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const headerHeight = document.querySelector('.header').offsetHeight;
        const scrollPosition = window.scrollY + headerHeight + 50;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`[href="#${sectionId}"]`);

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('active'));
                // Add active class to current section's nav link
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
            }
        });
    }

    // Header background change on scroll
    function updateHeaderBackground() {
        const header = document.querySelector('.header');
        if (window.scrollY > 50) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                header.style.background = 'rgba(38, 40, 40, 0.98)';
            }
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                header.style.background = 'rgba(38, 40, 40, 0.95)';
            }
        }
    }

    // Scroll animations
    function animateOnScroll() {
        const elements = document.querySelectorAll('.timeline__item, .project__card, .skill__category, .education__item, .award__item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('fade-in', 'visible');
            }
        });
    }

    // Initialize scroll animations
    function initScrollAnimations() {
        const elements = document.querySelectorAll('.timeline__item, .project__card, .skill__category, .education__item, .award__item');
        elements.forEach(element => {
            element.classList.add('fade-in');
        });
    }

    // Contact form handling with proper validation
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear any existing error messages
        clearFormErrors();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name').trim();
        const email = formData.get('email').trim();
        const message = formData.get('message').trim();
        
        let hasErrors = false;
        
        // Validate name
        if (!name || name.length < 2) {
            showFieldError('name', 'Please enter a valid name (at least 2 characters).');
            hasErrors = true;
        }
        
        // Validate email
        if (!email) {
            showFieldError('email', 'Please enter an email address.');
            hasErrors = true;
        } else if (!isValidEmail(email)) {
            showFieldError('email', 'Please enter a valid email address.');
            hasErrors = true;
        }
        
        // Validate message
        if (!message || message.length < 10) {
            showFieldError('message', 'Please enter a message (at least 10 characters).');
            hasErrors = true;
        }
        
        if (hasErrors) {
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showFormMessage('Thank you for your message! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });

    // Form validation helper functions
    function isValidEmail(email) {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    }

    function showFieldError(fieldName, message) {
        const field = document.getElementById(fieldName);
        const existingError = field.parentNode.querySelector('.field-error');
        
        if (existingError) {
            existingError.remove();
        }
        
        const errorElement = document.createElement('div');
        errorElement.className = 'field-error';
        errorElement.textContent = message;
        errorElement.style.cssText = `
            color: var(--color-error);
            font-size: var(--font-size-sm);
            margin-top: var(--space-4);
            display: block;
        `;
        
        field.parentNode.appendChild(errorElement);
        field.style.borderColor = 'var(--color-error)';
        field.focus();
    }

    function clearFormErrors() {
        const errorElements = contactForm.querySelectorAll('.field-error');
        errorElements.forEach(error => error.remove());
        
        const formFields = contactForm.querySelectorAll('.form-control');
        formFields.forEach(field => {
            field.style.borderColor = '';
        });
    }

    function showFormMessage(message, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message element
        const messageElement = document.createElement('div');
        messageElement.className = `form-message status status--${type}`;
        messageElement.textContent = message;
        messageElement.style.marginTop = '16px';
        messageElement.style.textAlign = 'center';
        
        // Insert after the form
        contactForm.appendChild(messageElement);
        
        // Remove message after 5 seconds
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.remove();
            }
        }, 5000);
    }

    // Fixed typing animation for hero section
    function typeWriter() {
        const taglines = [
            "Computing Science Student | Web Developer | Cybersecurity Enthusiast",
            "Passionate about AI/ML & Cloud Computing",
            "Building Secure & Innovative Solutions"
        ];
        
        const taglineElement = document.querySelector('.hero__subtitle');
        if (!taglineElement) return;
        
        let taglineIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let isWaiting = false;
        
        function type() {
            if (isWaiting) {
                isWaiting = false;
                setTimeout(type, 500);
                return;
            }
            
            const currentTagline = taglines[taglineIndex];
            
            if (isDeleting) {
                taglineElement.textContent = currentTagline.substring(0, charIndex - 1);
                charIndex--;
            } else {
                taglineElement.textContent = currentTagline.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let typeSpeed = isDeleting ? 30 : 80;
            
            if (!isDeleting && charIndex === currentTagline.length) {
                typeSpeed = 2000; // Pause at end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                taglineIndex = (taglineIndex + 1) % taglines.length;
                isWaiting = true;
                typeSpeed = 100;
            }
            
            setTimeout(type, typeSpeed);
        }
        
        // Start typing animation after a delay
        setTimeout(type, 1000);
    }

    // Skill item hover effects
    function initSkillHoverEffects() {
        const skillItems = document.querySelectorAll('.skill__item');
        
        skillItems.forEach(item => {
            item.addEventListener('mouseenter', function() {
                // Add a slight delay to create a wave effect
                const siblings = Array.from(item.parentNode.children);
                const index = siblings.indexOf(item);
                
                siblings.forEach((sibling, i) => {
                    if (Math.abs(i - index) <= 1) {
                        setTimeout(() => {
                            sibling.style.transform = 'translateY(-4px) scale(1.05)';
                        }, Math.abs(i - index) * 50);
                    }
                });
            });
            
            item.addEventListener('mouseleave', function() {
                const siblings = Array.from(item.parentNode.children);
                siblings.forEach(sibling => {
                    sibling.style.transform = '';
                });
            });
        });
    }

    // Project card tilt effect
    function initProjectCardEffects() {
        const projectCards = document.querySelectorAll('.project__card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-8px) rotateX(5deg)';
                this.style.transition = 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) rotateX(0deg)';
            });
        });
    }

    // Parallax effect for floating shapes
    function initParallaxEffect() {
        const shapes = document.querySelectorAll('.shape');
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset;
            
            shapes.forEach((shape, index) => {
                const speed = 0.5 + (index * 0.1);
                const yPos = -(scrollTop * speed);
                shape.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });
        });
    }

    // Loading animation
    function showLoadingAnimation() {
        // Add loading class to body
        document.body.classList.add('loading');
        
        // Remove loading class after content is ready
        setTimeout(() => {
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');
        }, 500);
    }

    // Progress bar for page scroll
    function initScrollProgress() {
        const progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: var(--color-primary);
            z-index: 9999;
            transition: width 0.1s ease;
        `;
        document.body.appendChild(progressBar);
        
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            progressBar.style.width = scrolled + '%';
        });
    }

    // Event listeners
    window.addEventListener('scroll', function() {
        updateActiveNavLink();
        updateHeaderBackground();
        animateOnScroll();
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        }
    });

    // Initialize all features
    initScrollAnimations();
    typeWriter();
    initSkillHoverEffects();
    initProjectCardEffects();
    initParallaxEffect();
    showLoadingAnimation();
    initScrollProgress();
    
    // Initial call for scroll-based functions
    updateActiveNavLink();
    updateHeaderBackground();
    animateOnScroll();

    // Intersection Observer for better performance
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, observerOptions);
        
        // Observe all animatable elements
        document.querySelectorAll('.timeline__item, .project__card, .skill__category, .education__item, .award__item').forEach(el => {
            observer.observe(el);
        });
    }
});

// Theme detection and handling
function handleThemeChange() {
    const darkModeQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    function updateTheme() {
        const header = document.querySelector('.header');
        if (darkModeQuery.matches) {
            header.style.background = window.scrollY > 50 ? 
                'rgba(38, 40, 40, 0.98)' : 'rgba(38, 40, 40, 0.95)';
        } else {
            header.style.background = window.scrollY > 50 ? 
                'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.95)';
        }
    }
    
    darkModeQuery.addListener(updateTheme);
    updateTheme();
}

// Initialize theme handling
handleThemeChange();

// Performance optimization: Debounce scroll events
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

// Replace direct scroll event listener with debounced version for better performance
const debouncedScrollHandler = debounce(function() {
    updateActiveNavLink();
    updateHeaderBackground();
    animateOnScroll();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);