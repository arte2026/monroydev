const isMobile =
  /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent)
  || window.innerWidth <= 640;

if (isMobile) {
  window.location.href = "mobile/index.html";
}

// Handles loading the events for <model-viewer>'s slotted progress bar
const onProgress = (event) => {
  const progressBar = event.target.querySelector('.progress-bar');
  const updatingBar = event.target.querySelector('.update-bar');
  updatingBar.style.width = `${event.detail.totalProgress * 100}%`;
  if (event.detail.totalProgress === 1) {
    event.target.addEventListener(
        'load',
        () => {
            requestAnimationFrame(() => {
                progressBar.classList.add('hide');
            });
        },
        { once: true }
    );

    event.target.removeEventListener('progress', onProgress);
}
    else {
    progressBar.classList.remove('hide');
  }
};
document.querySelector('model-viewer').addEventListener('progress', onProgress);

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_";

function scrambleText(el) {
    const original = el.dataset.text || el.textContent;
    el.dataset.text = original;

    let frame = 0;
    const totalFrames = original.length * 2;
    clearInterval(el._scrambleTimer);

    el._scrambleTimer = setInterval(() => {
        el.textContent = original
            .split("")
            .map((char, index) => {
                if (char === " ") return " ";
                if (index < frame / 2) return original[index];
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("");

        frame++;
        if (frame > totalFrames) {
            clearInterval(el._scrambleTimer);
            el.textContent = original;
        }
    }, 28);
}

document.querySelectorAll(".sidebar-item").forEach((item) => {
    const label = item.querySelector(".fx-label");
    if (!label) return;
    item.addEventListener("mouseenter", () => scrambleText(label));
});

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let particles = [];
const particleCount = 100;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;

    this.radius = Math.random() * 2 + 0.5;

    this.speedX = (Math.random() - 0.5) * 0.4;
    this.speedY = (Math.random() - 0.5) * 0.4;

    this.opacity = Math.random() * 0.6 + 0.3;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0) this.x = canvas.width;
    if (this.x > canvas.width) this.x = 0;

    if (this.y < 0) this.y = canvas.height;
    if (this.y > canvas.height) this.y = 0;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);

    ctx.fillStyle = `rgba(255,255,255,${this.opacity})`;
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

  requestAnimationFrame(animate);
}

init();
animate();