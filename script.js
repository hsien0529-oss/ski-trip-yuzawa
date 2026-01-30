// Navigation scroll
const mainNav = document.getElementById('mainNav');
const heroHeight = document.querySelector('.hero').offsetHeight;
window.addEventListener('scroll', () => {
    mainNav.classList.toggle('visible', window.scrollY > heroHeight - 100);
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('active')));

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
        }
    });
});

// Plan tabs
const planTabs = document.querySelectorAll('.plan-tab');
const planContents = document.querySelectorAll('.plan-content');
planTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        planTabs.forEach(t => t.classList.remove('active'));
        planContents.forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('plan-' + tab.dataset.plan).classList.add('active');
    });
});

// Scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.day-card,.feature-box,.food-card,.resort-card,.tip-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity .6s,transform .6s';
    observer.observe(el);
});

const style = document.createElement('style');
style.textContent = '.animate-in{opacity:1!important;transform:translateY(0)!important}';
document.head.appendChild(style);

// Active nav highlight
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
            navItems.forEach(a => {
                a.classList.toggle('active', a.getAttribute('href') === '#' + section.id);
            });
        }
    });
});

console.log('%c 🎿 越後湯澤滑雪之旅 ', 'background:linear-gradient(135deg,#1e3a5f,#48cae4);color:#fff;font-size:20px;padding:10px 20px;border-radius:10px');
