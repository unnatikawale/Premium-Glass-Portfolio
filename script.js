// ==========================================
// THREE.JS 3D BACKGROUND SETUP
// ==========================================
let scene, camera, renderer, particles;

function initThreeJS() {
    const canvas = document.getElementById('threejs-canvas');
    
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 100;
    
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    
    // Create particle system
    const geometry = new THREE.BufferGeometry();
    const particleCount = 150;
    const positionArray = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        positionArray[i] = (Math.random() - 0.5) * 400;
        positionArray[i + 1] = (Math.random() - 0.5) * 400;
        positionArray[i + 2] = (Math.random() - 0.5) * 400;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(positionArray, 3));
    
    const material = new THREE.PointsMaterial({
        size: 2,
        color: 0xFF006E,
        transparent: true,
        opacity: 0.3,
        sizeAttenuation: true
    });
    
    particles = new THREE.Points(geometry, material);
    scene.add(particles);
    
    // Animation loop
    function animate() {
        requestAnimationFrame(animate);
        
        particles.rotation.x += 0.0002;
        particles.rotation.y += 0.0003;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    // Handle window resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// ==========================================
// NAVIGATION & SCROLL HANDLING
// ==========================================
const navLinks = document.querySelectorAll('.nav-link');
const navMenu = document.getElementById('navMenu');
const navToggle = document.getElementById('navToggle');

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
        }
    });
    
    // Hide scroll indicator after scrolling
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (window.scrollY > 100) {
        scrollIndicator.style.opacity = '0';
        scrollIndicator.style.pointerEvents = 'none';
    } else {
        scrollIndicator.style.opacity = '1';
        scrollIndicator.style.pointerEvents = 'auto';
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe glass cards for animations
document.querySelectorAll('.glass-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ==========================================
// FORM HANDLING
// ==========================================
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage2');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('formName').value,
        email: document.getElementById('formEmail').value,
        subject: document.getElementById('formSubject').value,
        message: document.getElementById('formMessage').value
    };
    
    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        showFormMessage('Please fill all fields', 'error');
        return;
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showFormMessage('Please enter a valid email', 'error');
        return;
    }
    
    try {
        // Simulate form submission (In production, send to backend)
        showFormMessage('Sending...', '');
        
        // Simulate delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        showFormMessage('Message sent successfully! I`ll get back to you soon.', 'success');
        contactForm.reset();
        
        // Clear message after 3 seconds
        setTimeout(() => {
            formMessage.textContent = '';
        }, 3000);
        
    } catch (error) {
        showFormMessage('Error sending message. Please try again.', 'error');
    }
});

function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = 'form-message';
    if (type) {
        formMessage.classList.add(type);
    }
}

// ==========================================
// SMOOTH SCROLL BEHAVIOR
// ==========================================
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

// ==========================================
// PARALLAX EFFECT
// ==========================================
window.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.gradient-orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const xPos = (x - 0.5) * speed;
        const yPos = (y - 0.5) * speed;
        orb.style.transform = `translate(${xPos}px, ${yPos}px)`;
    });
});

// ==========================================
// TYPING ANIMATION
// ==========================================
function createTypingAnimation() {
    const text = "Full Stack Developer";
    let index = 0;
    let isDeleting = false;
    let typingDelay = 100;
    let deletingDelay = 50;
    let pauseDelay = 2000;
    let pauseTime = 0;
    
    function type() {
        const typeTarget = document.querySelector('.hero-subtitle');
        
        if (!isDeleting && index < text.length) {
            typeTarget.textContent = text.substring(0, ++index) + '|';
            setTimeout(type, typingDelay);
        } else if (index === text.length) {
            pauseTime = Date.now();
            isDeleting = true;
            setTimeout(type, pauseDelay);
        } else if (isDeleting && index > 0) {
            typeTarget.textContent = text.substring(0, --index) + '|';
            setTimeout(type, deletingDelay);
        } else if (index === 0 && isDeleting) {
            isDeleting = false;
            setTimeout(type, 500);
        }
    }
    
    type();
}

// ==========================================
// FLOATING ANIMATION FOR ELEMENTS
// ==========================================
function addFloatingAnimation() {
    const elements = document.querySelectorAll('.image-glass, .glass-card');
    elements.forEach((el, index) => {
        const random = Math.random() * 2 + 2;
        el.style.animation = `float ${random}s ease-in-out infinite`;
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

// ==========================================
// STAGGERED TEXT ANIMATION
// ==========================================
function staggerTextAnimation() {
    const titleWords = document.querySelectorAll('.hero-title .word');
    titleWords.forEach((word, index) => {
        word.style.animation = `fadeInUp 0.8s ease-out forwards`;
        word.style.animationDelay = `${index * 0.2}s`;
    });
}

// ==========================================
// COUNTER ANIMATION
// ==========================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// ==========================================
// PAGE LOAD INITIALIZATION
// ==========================================
window.addEventListener('load', () => {
    // Initialize Three.js
    initThreeJS();
    
    // Start animations
    createTypingAnimation();
    staggerTextAnimation();
    addFloatingAnimation();
    
    // Add fade-in to page
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================
// CURSOR TRACKING (Optional Enhancement)
// ==========================================
const cursor = {
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    speed: 0.1
};

document.addEventListener('mousemove', (e) => {
    cursor.x = e.clientX;
    cursor.y = e.clientY;
});

// Add interactive hover effects to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==========================================
// LAZY LOAD IMAGES
// ==========================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==========================================
// PERFORMANCE OPTIMIZATION
// ==========================================
let ticking = false;

function updateOnScroll() {
    const heroSection = document.querySelector('.hero-content');
    const scrollY = window.scrollY;
    
    if (heroSection) {
        heroSection.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
    
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
});

// ==========================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================
// Reduced motion support
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (prefersReducedMotion.matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    const style = document.createElement('style');
    style.textContent = `
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ==========================================
// DEBUG MODE (Remove in production)
// ==========================================
function enableDebugMode() {
    console.log('🎨 Premium Glass Portfolio Loaded Successfully');
    console.log('📊 Three.js Scene:', scene);
    console.log('🎬 Renderer:', renderer);
    console.log('🚀 Ready to explore!');
}

if (window.location.hash === '#debug') {
    enableDebugMode();
}

// Log initialization
console.log('%c✨ Unnati Kawale\'s Premium 3D Portfolio', 'font-size: 20px; font-weight: bold; color: #FF006E;');
console.log('%cBuilt with HTML5, CSS3, Vanilla JS & Three.js', 'font-size: 12px; color: #8338EC;');