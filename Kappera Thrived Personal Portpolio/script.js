// Portfolio JavaScript - 100% Vanilla JS

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initTheme();
    initMobileMenu();
    initActiveNav();
    initCounterAnimations();
    initContactForm();
    initModal();
    initBackToTop();
    updateCurrentYear();
    
    // Performance metrics
    calculatePageSize();
    calculateLoadTime();
});

// ===== THEME TOGGLE =====
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    
    // Check for saved theme or prefer-color-scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(themeIcon, savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(themeIcon, newTheme);
    });
}

function updateThemeIcon(icon, theme) {
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.innerHTML = navLinks.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
    });
    
    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// ===== ACTIVE NAV LINK =====
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function updateActiveNav() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial check
}

// ===== COUNTER ANIMATIONS =====
function initCounterAnimations() {
    const counters = [
        { element: document.getElementById('projectsCount'), target: 15, duration: 2000 },
        { element: document.getElementById('codeLines'), target: 50000, duration: 2500, suffix: '+' },
        { element: document.getElementById('clientHours'), target: 1200, duration: 2000, suffix: '+' }
    ];
    
    let animated = false;
    
    function animateCounters() {
        if (animated) return;
        
        const heroSection = document.querySelector('.hero');
        const heroPosition = heroSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (heroPosition < screenPosition) {
            animated = true;
            
            counters.forEach(counter => {
                animateCounter(counter.element, counter.target, counter.duration, counter.suffix);
            });
        }
    }
    
    function animateCounter(element, target, duration, suffix = '') {
        let start = 0;
        const increment = target / (duration / 16); // 60fps
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + suffix;
            }
        }, 16);
    }
    
    window.addEventListener('scroll', animateCounters);
    animateCounters(); // Initial check
}

// ===== CONTACT FORM =====
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        if (!name || !email || !subject || !message) {
            showFormMessage('Please fill in all fields.', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        showFormMessage('Sending message...', 'info');
        
        setTimeout(() => {
            // In a real application, you would send this data to a server
            console.log('Form submitted:', { name, email, subject, message });
            
            showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
            contactForm.reset();
            
            // Reset message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }, 1500);
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormMessage(text, type) {
    const formMessage = document.getElementById('formMessage');
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
}

// ===== MODAL =====
function initModal() {
    const modal = document.getElementById('projectModal');
    const modalClose = document.getElementById('modalClose');
    
    // Close modal when clicking X
    modalClose.addEventListener('click', () => {
        modal.classList.remove('active');
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });
}

// Project details data
const projectDetails = {
    performance: {
        title: "Website Performance Analysis Tool",
        technologies: ["Java", "HTML", "Core Web Vitals API", "Google PageSpeed Insights API"],
        description: "A comprehensive tool for analyzing website performance metrics using industry-standard APIs.",
        features: [
            "Automated performance analysis using Google PageSpeed Insights API",
            "Assessment of key performance metrics: LCP (Largest Contentful Paint), INP (Interaction to Next Paint), CLS (Cumulative Layout Shift)",
            "Detailed performance reporting with actionable insights",
            "Batch processing capabilities for multiple URLs",
            "Export reports in JSON and CSV formats"
        ],
        challenges: "Implementing real-time API calls while maintaining response efficiency",
        solutions: "Implemented caching mechanism and async processing for better performance"
    },
    tasktracker: {
        title: "Online Task Tracker Web Application",
        technologies: ["Java", "JSP", "Servlet", "MySQL", "HTML/CSS", "JavaScript"],
        description: "Full-stack MVC task management application with user authentication and database operations.",
        features: [
            "User authentication and session management",
            "CRUD operations for tasks (Create, Read, Update, Delete)",
            "Task categorization and prioritization",
            "Input validation and error handling",
            "Database optimization using normalization techniques",
            "Responsive design for mobile and desktop"
        ],
        challenges: "Managing concurrent user sessions and database connections",
        solutions: "Implemented connection pooling and proper session management"
    },
    lms: {
        title: "Student Learning Management System",
        technologies: ["Spring Boot", "MySQL", "HTML/CSS", "JavaScript", "Thymeleaf"],
        description: "Learning Management System with role-based access control and course management.",
        features: [
            "Role-based authentication (Admin/Student/Instructor)",
            "Course creation, enrollment, and management",
            "Progress tracking and grade management",
            "Discussion forums and announcements",
            "File upload/download for course materials",
            "Email notifications for important updates"
        ],
        challenges: "Implementing secure file upload and download functionality",
        solutions: "Used Spring Security for authentication and implemented proper file validation"
    }
};

function showProjectDetails(projectId) {
    const project = projectDetails[projectId];
    const modal = document.getElementById('projectModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    
    if (!project) return;
    
    modalTitle.textContent = project.title;
    
    modalContent.innerHTML = `
        <div class="project-details">
            <div class="detail-section">
                <h4><i class="fas fa-info-circle"></i> Description</h4>
                <p>${project.description}</p>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-tools"></i> Technologies Used</h4>
                <div class="tech-tags">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-star"></i> Key Features</h4>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-exclamation-triangle"></i> Challenges</h4>
                <p>${project.challenges}</p>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-lightbulb"></i> Solutions</h4>
                <p>${project.solutions}</p>
            </div>
            
            <div class="detail-section">
                <h4><i class="fas fa-code"></i> Code Quality Standards</h4>
                <div class="quality-standards">
                    <span><i class="fas fa-check"></i> Clean Code Principles</span>
                    <span><i class="fas fa-check"></i> Proper Documentation</span>
                    <span><i class="fas fa-check"></i> Error Handling</span>
                    <span><i class="fas fa-check"></i> Input Validation</span>
                    <span><i class="fas fa-check"></i> Security Best Practices</span>
                </div>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// ===== BACK TO TOP =====
function initBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.id = 'backToTop';
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fas fa-arrow-up"></i>';
    document.body.appendChild(backToTop);
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    // Add CSS for back to top button
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background-color: var(--primary-color);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 1.25rem;
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            transition: var(--transition);
        }
        
        .back-to-top.show {
            display: flex;
        }
        
        .back-to-top:hover {
            background-color: var(--secondary-color);
            transform: translateY(-3px);
        }
    `;
    document.head.appendChild(style);
}

// ===== UTILITY FUNCTIONS =====
function updateCurrentYear() {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
}

function calculatePageSize() {
    const pageSize = Math.round(performance.getEntriesByType("resource")
        .filter(r => r.initiatorType === "script" || r.initiatorType === "link" || r.initiatorType === "img")
        .reduce((a, r) => a + r.transferSize, 0) / 1024);
    
    document.getElementById('pageSize').textContent = pageSize;
}

function calculateLoadTime() {
    const loadTime = Math.round(performance.timing.loadEventEnd - performance.timing.navigationStart);
    document.getElementById('loadTime').textContent = loadTime;
    
    // Calculate performance score (simplified)
    let perfScore = 100;
    if (loadTime > 3000) perfScore -= 20;
    if (loadTime > 5000) perfScore -= 30;
    
    document.getElementById('perfScore').textContent = perfScore;
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.project-card, .skill-item, .quality-card').forEach(el => {
        observer.observe(el);
    });
}

// Initialize scroll animations
initScrollAnimations();

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== SKILL BARS ANIMATION =====
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-level');
    
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-level') || bar.style.width;
        bar.style.width = '0%';
        
        setTimeout(() => {
            bar.style.width = width;
        }, 300);
    });
}

// Animate skill bars when skills section is in view
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const skillsSection = document.querySelector('.skills');
if (skillsSection) {
    skillsObserver.observe(skillsSection);
}

// ===== PROJECT DETAILS MODAL STYLES =====
const modalStyles = document.createElement('style');
modalStyles.textContent = `
    .project-details {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
    }
    
    .detail-section h4 {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 0.75rem;
        color: var(--primary-color);
    }
    
    .detail-section p {
        color: var(--text-secondary);
        line-height: 1.6;
    }
    
    .detail-section ul {
        list-style: none;
        padding-left: 0;
    }
    
    .detail-section li {
        margin-bottom: 0.5rem;
        padding-left: 1.5rem;
        position: relative;
    }
    
    .detail-section li::before {
        content: '▸';
        position: absolute;
        left: 0;
        color: var(--primary-color);
    }
    
    .quality-standards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1rem;
    }
    
    .quality-standards span {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.875rem;
        color: var(--text-secondary);
    }
    
    .quality-standards i {
        color: var(--accent-color);
    }
`;
document.head.appendChild(modalStyles);