// App JavaScript: particles, lottie, theme, cursor, toggles
(function(){
  const particlesEl = document.querySelector('.particles');
  let particleCount = 35;
  let bokehCount = 8;

  const isMobile = window.matchMedia("(max-width:520px)").matches;
  if (isMobile) {
    particleCount = 10;
    bokehCount = 3;
    document.documentElement.style.setProperty('--glass-blur', '6px');
  }

  let particlesEnabled = true;
  const particleToggleBtn = document.getElementById('particleToggle');
  particleToggleBtn.addEventListener('click', () => {
    particlesEnabled = !particlesEnabled;
    particlesEl.style.display = particlesEnabled ? 'block' : 'none';
    particleToggleBtn.textContent = particlesEnabled ? '✨ Particles' : '⚪ Particles';
  });

  const colors = [
    'rgba(255,255,255,0.95)',
    'rgba(0,234,255,0.95)',
    'rgba(255,0,212,0.92)',
    'rgba(255,215,0,0.9)'
  ];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle ' + (Math.random() > 0.6 ? 'glow' : '');
    const size = rand(4, 18);
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.background = color;
    p.style.left = rand(0, 100) + 'vw';
    p.style.top = rand(110, 200) + 'vh';
    p.style.animationDuration = rand(6, 18) + 's';
    p.style.animationDelay = rand(0, 6) + 's';
    p.style.opacity = rand(0.5, 1);
    particlesEl.appendChild(p);
  }

  for (let i = 0; i < bokehCount; i++) {
    const b = document.createElement('div');
    b.className = 'bokeh';
    const size = rand(40, 160);
    b.style.width = size + 'px';
    b.style.height = size + 'px';
    b.style.left = rand(-10, 100) + 'vw';
    b.style.top = rand(0, 100) + 'vh';
    b.style.opacity = rand(0.08, 0.5);
    b.style.animationDuration = rand(10, 28) + 's';
    particlesEl.appendChild(b);
  }

  // Mouse-follow lighting
  const card = document.getElementById('card');
  function updateCursor(e) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--cursor-x', x + 'px');
    card.style.setProperty('--cursor-y', y + 'px');
  }
  window.addEventListener('pointermove', (e) => {
    updateCursor(e);
  }, { passive: true });

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const stored = localStorage.getItem('site-theme') || 'dark';
  root.setAttribute('data-theme', stored);
  themeBtn.textContent = (stored === 'dark') ? '🌙 Theme' : '☀️ Theme';

  themeBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('site-theme', next);
    themeBtn.textContent = (next === 'dark') ? '🌙 Theme' : '☀️ Theme';
  });

  // Lottie mascot
  (function loadLottie(){
    const script = document.createElement('script');
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/lottie-web/5.9.6/lottie.min.js";
    script.onload = () => {
      try {
        lottie.loadAnimation({
          container: document.getElementById('lottie'),
          renderer: 'svg',
          loop: true,
          autoplay: true,
          // <-- Using a human character Lottie JSON
          path: 'https://assets7.lottiefiles.com/packages/lf20_q5pk6p1k.json'
        });
      } catch (err) {
        document.getElementById('lottie').innerHTML = '<div style="font-size:48px">🙂</div>';
      }
    };
    script.onerror = () => {
      document.getElementById('lottie').innerHTML = '<div style="font-size:48px">🙂</div>';
    };
    document.body.appendChild(script);
  })();

  // Reduce motion fallback
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    particlesEl.style.display = 'none';
  }

  window.addEventListener('resize', () => {
    // adapt particle opacity
    if (window.innerWidth < 520) {
      particlesEl.style.opacity = '0.85';
    } else {
      particlesEl.style.opacity = '1';
    }
  });
})();
