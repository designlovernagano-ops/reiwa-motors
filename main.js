// Hero slider
let currentSlide = 0;
const totalSlides = 3;

function goSlide(n) {
  currentSlide = n;
  document.getElementById('heroSlides').style.transform = 'translateX(-' + (n * 100) + '%)';
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === n));
}

setInterval(() => goSlide((currentSlide + 1) % totalSlides), 4500);

// Bikes scroll
function scrollBikes(dir) {
  document.getElementById('bikesScroll').scrollLeft += dir * 310;
}

// Nav scroll effect
window.addEventListener('scroll', () => {
  document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 40);
});

// Mobile nav toggle
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

// Fade up on scroll
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));
