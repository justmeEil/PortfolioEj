// Particle Animation
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];
const particleCount = 100;

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
    }

    draw() {
        ctx.fillStyle = `rgba(183, 75, 75, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function init() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });

    // Draw connecting lines
    particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.strokeStyle = `rgba(183, 75, 75, ${0.15 * (1 - distance / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        });
    });

    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

init();
animate();

// Mobile Menu Toggle
const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuIcon.classList.toggle('active');
});

// Close menu when clicking a link
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!menuIcon.contains(e.target) && !navbar.contains(e.target)) {
        navbar.classList.remove('active');
        menuIcon.classList.remove('active');
    }
});

// Slider Function (for photo galleries)
function createSlider(slidesId, dotsId, prevId, nextId) {
    const slides = document.getElementById(slidesId);
    const dotsContainer = document.getElementById(dotsId);
    
    // Check if elements exist before proceeding
    if (!slides || !dotsContainer) return;
    
    const totalSlides = slides.children.length;
    let index = 0;

    // Create dots
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => showSlide(i));
        dotsContainer.appendChild(dot);
    }

    const dots = dotsContainer.querySelectorAll('.dot');

    function showSlide(i) {
        index = (i + totalSlides) % totalSlides;
        slides.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, j) => d.classList.toggle('active', j === index));
    }

    const nextBtn = document.getElementById(nextId);
    const prevBtn = document.getElementById(prevId);
    
    if (nextBtn) nextBtn.onclick = () => showSlide(index + 1);
    if (prevBtn) prevBtn.onclick = () => showSlide(index - 1);

    setInterval(() => showSlide(index + 1), 4000);
}

// Initialize sliders only if they exist on the page
if (document.getElementById('slides1')) {
    createSlider('slides1', 'dots1', 'prev1', 'next1');
}
if (document.getElementById('slides2')) {
    createSlider('slides2', 'dots2', 'prev2', 'next2');
}

// Folder Toggle Functionality
document.addEventListener('DOMContentLoaded', () => {
    const folderItems = document.querySelectorAll('.folder-item[data-folder]');
    
    folderItems.forEach(folder => {
        folder.addEventListener('click', (e) => {
            // Prevent triggering when clicking download button
            if (e.target.closest('.download-icon')) return;
            
            const folderName = folder.getAttribute('data-folder');
            const content = document.getElementById(`${folderName}-content`);
            
            if (content) {
                // Toggle active class
                folder.classList.toggle('active');
                content.classList.toggle('active');
            }
        });
    });
});