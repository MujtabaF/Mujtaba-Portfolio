// Contact form functionality removed - replaced with direct resume download
// The contact section now features a direct download link for the resume

// Portfolio Website JavaScript

const GITHUB_USER = 'MujtabaF';
const REPOS_EXCLUDE = new Set(['MujtabaF']);

/** Shown when GitHub's API returns an empty description (keeps cards useful at job fairs). */
const REPO_DESCRIPTION_HINTS = {
    Enerlytics: 'Hackathon codebase for renewable-energy analytics, dashboards, and forecasting workflows.',
    'Emergency-Reporting-Service': 'CMPT 272 team project: web-based emergency reporting and map-backed monitoring.',
    'Neura-Linker': 'Python project for structured scripts, tooling, and experimentation—see README on GitHub.',
    'Data-Jam': 'DSSS DataJam submission: data pipelines, ML, and presentation assets for energy forecasting.',
    'Mujtaba-Portfolio': 'Deployable portfolio site (HTML/CSS/JS) — precursor or variant of this presentation.',
    'Kidney-Net': 'Exploring deep learning for medical-imaging style workflows in Python.'
};

const GITHUB_REPOS_FALLBACK = [
    { name: 'Egg-Catcher', html_url: 'https://github.com/MujtabaF/Egg-Catcher', description: 'Catch falling eggs with score and lives — Python / Tkinter.', language: 'Python', pushed_at: '2026-03-23T16:16:45Z', stargazers_count: 0 },
    { name: 'Playlist', html_url: 'https://github.com/MujtabaF/Playlist', description: 'Playlist class using a linked list and dynamic array for songs.', language: 'C++', pushed_at: '2026-03-23T16:16:44Z', stargazers_count: 0 },
    { name: 'Hospital-Management-System', html_url: 'https://github.com/MujtabaF/Hospital-Management-System', description: 'Bed allocation, resource tracking, staff and pricing in C++.', language: 'C++', pushed_at: '2026-03-23T16:16:42Z', stargazers_count: 0 },
    { name: 'Mujtaba-Portfolio', html_url: 'https://github.com/MujtabaF/Mujtaba-Portfolio', description: 'Earlier portfolio deployment; related front-end/CSS work.', language: 'CSS', pushed_at: '2026-03-23T16:16:39Z', stargazers_count: 0 },
    { name: 'Emergency-Reporting-Service', html_url: 'https://github.com/MujtabaF/Emergency-Reporting-Service', description: 'Web emergency reporting and monitoring (CMPT 272 team project).', language: 'JavaScript', pushed_at: '2026-03-23T16:16:31Z', stargazers_count: 0 },
    { name: 'Neura-Linker', html_url: 'https://github.com/MujtabaF/Neura-Linker', description: 'Python project for structured experimentation and tooling.', language: 'Python', pushed_at: '2026-03-23T16:16:29Z', stargazers_count: 0 },
    { name: 'Enerlytics', html_url: 'https://github.com/MujtabaF/Enerlytics', description: 'Renewable energy / analytics hackathon codebase.', language: 'HTML', pushed_at: '2026-03-23T16:16:26Z', stargazers_count: 0 },
    { name: 'Kidney-Net', html_url: 'https://github.com/MujtabaF/Kidney-Net', description: 'Deep learning exploration for medical imaging workflows.', language: 'Python', pushed_at: '2026-01-06T23:28:21Z', stargazers_count: 0 },
    { name: 'Data-Jam', html_url: 'https://github.com/MujtabaF/Data-Jam', description: 'DSSS DataJam winning renewable forecasting work.', language: 'HTML', pushed_at: '2025-10-26T01:35:24Z', stargazers_count: 2 },
    { name: 'Store-Inventory', html_url: 'https://github.com/MujtabaF/Store-Inventory', description: 'Demo of updating store inventory.', language: 'Python', pushed_at: '2024-06-16T04:53:44Z', stargazers_count: 0 },
    { name: 'Rock-Paper-and-Scissors', html_url: 'https://github.com/MujtabaF/Rock-Paper-and-Scissors', description: 'Classic RPS vs the computer.', language: 'Python', pushed_at: '2024-06-16T04:48:05Z', stargazers_count: 0 },
    { name: 'Snap-Game', html_url: 'https://github.com/MujtabaF/Snap-Game', description: 'Two-player reaction game with colours.', language: 'Python', pushed_at: '2024-06-16T04:47:00Z', stargazers_count: 0 },
    { name: 'Matchmaker', html_url: 'https://github.com/MujtabaF/Matchmaker', description: 'Match-the-items puzzle in Python.', language: 'Python', pushed_at: '2024-06-16T04:42:34Z', stargazers_count: 0 },
    { name: 'Python-Snake-Game', html_url: 'https://github.com/MujtabaF/Python-Snake-Game', description: 'Classic snake using Python libraries.', language: 'Python', pushed_at: '2024-06-16T04:32:40Z', stargazers_count: 0 }
];

function repoFilterCategories(repo) {
    const name = (repo.name || '').toLowerCase();
    const desc = (repo.description || '').toLowerCase();
    const lang = (repo.language || '').toLowerCase();
    const blob = `${name} ${desc}`;
    const tags = new Set();
    if (/kidney|neura|data-jam|enerlytics|forecast|renewable|machine learning|xgboost|prophet|data jam/i.test(blob)) tags.add('ml');
    if (lang === 'javascript' || lang === 'html' || lang === 'css' || /emergency|reporting|portfolio/.test(name)) tags.add('web');
    if (lang === 'c++' || /hospital-management|playlist/.test(name)) tags.add('systems');
    if (lang === 'python' || /python/.test(name)) tags.add('python');
    if (/egg|snake|snap|matchmaker|rock-paper|scissors|catcher|game/.test(name)) tags.add('games');
    return Array.from(tags);
}

function formatRepoDate(iso) {
    if (!iso) return '';
    try {
        return new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'short' });
    } catch {
        return '';
    }
}

function buildRepoCard(repo) {
    const cats = repoFilterCategories(repo);
    const catAttr = ['all', ...cats].join(' ');
    const hint = REPO_DESCRIPTION_HINTS[repo.name];
    const raw = (repo.description && repo.description.trim()) || (hint && hint.trim()) || '';
    const desc = raw || 'Open the repo on GitHub for the README and source.';
    const lang = repo.language || '—';

    const a = document.createElement('a');
    a.className = 'repo-card fade-in';
    a.href = repo.html_url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.dataset.categories = catAttr;

    const top = document.createElement('div');
    top.className = 'repo-card__top';
    const h = document.createElement('h4');
    h.className = 'repo-card__name';
    h.textContent = repo.name;
    const langEl = document.createElement('span');
    langEl.className = 'repo-card__lang';
    langEl.textContent = lang;
    top.appendChild(h);
    top.appendChild(langEl);

    const p = document.createElement('p');
    p.className = 'repo-card__desc';
    p.textContent = desc;

    const meta = document.createElement('div');
    meta.className = 'repo-card__meta';
    const updated = formatRepoDate(repo.pushed_at);
    if (updated) {
        const u = document.createElement('span');
        u.textContent = `Updated ${updated}`;
        meta.appendChild(u);
    }
    if (repo.stargazers_count > 0) {
        const s = document.createElement('span');
        s.textContent = `★ ${repo.stargazers_count}`;
        meta.appendChild(s);
    }
    if (repo.forks_count > 0) {
        const f = document.createElement('span');
        f.textContent = `Forks ${repo.forks_count}`;
        meta.appendChild(f);
    }

    a.appendChild(top);
    a.appendChild(p);
    a.appendChild(meta);
    return a;
}

function wireRepoFilters(grid) {
    const buttons = document.querySelectorAll('.filter-btn');
    if (!buttons.length || !grid) return;

    function apply(filter) {
        grid.querySelectorAll('.repo-card').forEach((card) => {
            const set = card.dataset.categories.split(/\s+/).filter(Boolean);
            const show = filter === 'all' || set.includes(filter);
            card.style.display = show ? '' : 'none';
        });
    }

    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const f = btn.getAttribute('data-filter') || 'all';
            buttons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
            apply(f);
        });
    });
}

function observeRepoCards(grid) {
    if (!('IntersectionObserver' in window) || !grid) return;
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) entry.target.classList.add('visible');
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    grid.querySelectorAll('.repo-card').forEach((el) => observer.observe(el));
}

function loadGithubRepos() {
    const grid = document.getElementById('githubReposGrid');
    const status = document.getElementById('githubReposStatus');
    if (!grid) return;

    function render(repos, usedFallback) {
        grid.innerHTML = '';
        repos
            .filter((r) => r && r.name && !REPOS_EXCLUDE.has(r.name))
            .sort((a, b) => new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0))
            .forEach((repo) => grid.appendChild(buildRepoCard(repo)));
        grid.setAttribute('aria-busy', 'false');
        if (status) {
            status.textContent = usedFallback
                ? 'Showing a local snapshot (GitHub API unavailable). Refresh later for live metadata.'
                : '';
        }
        wireRepoFilters(grid);
        observeRepoCards(grid);
    }

    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`)
        .then((res) => {
            if (!res.ok) throw new Error('bad status');
            return res.json();
        })
        .then((data) => {
            if (!Array.isArray(data)) throw new Error('not array');
            render(data, false);
        })
        .catch(() => {
            render(GITHUB_REPOS_FALLBACK, true);
        });
}

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav__link');

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        const isExpanded = navToggle.classList.contains('active');
        navToggle.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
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
        const elements = document.querySelectorAll('.timeline__item, .project__card, .repo-card, .skill__category, .education__item, .award__item');
        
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
        const elements = document.querySelectorAll('.timeline__item, .project__card, .repo-card, .skill__category, .education__item, .award__item');
        elements.forEach(element => {
            element.classList.add('fade-in');
        });
    }

    // Contact form handling with proper validation (guarded in case form is removed)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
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
    }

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
        
        const taglineElement = document.querySelector('.hero__dynamic');
        if (!taglineElement) return;

        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            taglineElement.textContent = taglines[0];
            return;
        }
        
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
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }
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
            navToggle.setAttribute('aria-expanded', 'false');
        }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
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
    loadGithubRepos();
    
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
        document.querySelectorAll('.timeline__item, .project__card, .repo-card, .skill__category, .education__item, .award__item').forEach(el => {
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

const openCert = document.getElementById('open-cert');
if (openCert) {
    openCert.addEventListener('click', function () {
        const certUrl = 'DSSS DataJam Winner Certificate - Mujtaba Mohammed.png';
        window.open(certUrl, '_blank');
    });
}

const openIbm = document.getElementById('open-ibm');
if (openIbm) {
    openIbm.addEventListener('click', function () {
        const certUrl = 'DSSS DataJam Winner Certificate - Mujtaba Mohammed.png';
        window.open(certUrl, '_blank');
    });
}