const openBtn = document.getElementById('openBtn');
const content = document.getElementById('content');
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseText = document.getElementById('surpriseText');

openBtn.addEventListener('click', () => {
  content.scrollIntoView({ behavior: 'smooth' });
  burstHearts(18);
});

surpriseBtn.addEventListener('click', () => {
  surpriseText.classList.toggle('show');
  burstHearts(28);
  surpriseBtn.textContent = surpriseText.classList.contains('show') ? '🤍' : 'Нажми сюда 😊';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function burstHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.textContent = Math.random() > .35 ? '🤍' : '🌹';
    heart.style.position = 'fixed';
    heart.style.left = `${45 + Math.random() * 10}%`;
    heart.style.top = `${62 + Math.random() * 8}%`;
    heart.style.zIndex = '999';
    heart.style.pointerEvents = 'none';
    heart.style.fontSize = `${14 + Math.random() * 18}px`;
    heart.style.transition = 'all 1.8s cubic-bezier(.2,.7,.2,1)';
    heart.style.opacity = '1';
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translate(${(Math.random() - .5) * 260}px, ${-180 - Math.random() * 260}px) rotate(${(Math.random() - .5) * 100}deg)`;
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 1900);
  }
}

const canvas = document.getElementById('sparkles');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  particles = Array.from({ length: Math.min(70, Math.floor(innerWidth / 12)) }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.5 + .3,
    s: Math.random() * .25 + .08,
    a: Math.random() * .65 + .15
  }));
}

function animate() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of particles) {
    p.y -= p.s;
    if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,235,244,${p.a})`;
    ctx.fill();
  }
  requestAnimationFrame(animate);
}

addEventListener('resize', resize);
resize();
animate();
