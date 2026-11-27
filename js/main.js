// Mobile navigation
const menuToggle = document.querySelector('#menuToggle');
const nav = document.querySelector('#nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

// Gentle snowfall — pauses automatically for reduced-motion preferences.
(() => {
  const canvas = document.querySelector('#snow');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let width, height, flakes = [];
  const count = () => Math.min(115, Math.floor(width / 9));
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({length: count()}, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.8 + .4, speed: Math.random() * .65 + .25,
      drift: (Math.random() - .5) * .35, alpha: Math.random() * .5 + .2
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(230,245,250,${f.alpha})`; ctx.fill();
      f.y += f.speed; f.x += f.drift + Math.sin(f.y * .008) * .15;
      if (f.y > height + 4) { f.y = -5; f.x = Math.random() * width; }
      if (f.x < -5) f.x = width + 5;
      if (f.x > width + 5) f.x = -5;
    }
    requestAnimationFrame(draw);
  }
  window.addEventListener('resize', resize, {passive:true});
  resize(); draw();
})();
