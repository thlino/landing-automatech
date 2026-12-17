document.addEventListener('DOMContentLoaded', () => {

  // ===== GLOBAL PARTICLES CANVAS =====
  (function () {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let raf;
    let active = !document.hidden;

    function resize() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function initParticles() {
      resize();
      particles = Array.from({ length: 80 }, () => ({
        x:  Math.random() * canvas.width,
        y:  Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
        r:  Math.random() * 1.0 + 0.4,
        o:  Math.random() * 0.4 + 0.15,
      }));
    }

    function draw() {
      if (active) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height)  p.vy *= -1;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(34,211,238,${p.o})`;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const d = Math.hypot(q.x - p.x, q.y - p.y);
            if (d < 120) {
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(34,211,238,${0.07 * (1 - d / 120)})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      raf = requestAnimationFrame(draw);
    }

    document.addEventListener('visibilitychange', () => {
      active = !document.hidden;
    });

    window.addEventListener('resize', () => {
      cancelAnimationFrame(raf);
      resize();
      draw();
    }, { passive: true });

    initParticles();
    draw();
  })();

  // ===== SCROLL ANIMATIONS =====
  const animElements = document.querySelectorAll('.anim');

  const animObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animElements.forEach((el) => animObserver.observe(el));

  // ===== HERO TIME ANIMATION =====
  const heroTime = document.getElementById('hero-time');
  if (heroTime) {
    setTimeout(() => heroTime.classList.add('visible'), 300);
  }

  // ===== HERO PARALLAX =====
  (function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.innerWidth < 768) return;

    const heroContent = document.querySelector('.hero__content');
    if (!heroContent) return;

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) {
        heroContent.style.transform = `translateY(${y * 0.08}px)`;
      }
    }, { passive: true });
  })();

  // ===== CHAT MESSAGES ANIMATION =====
  const chatSection = document.getElementById('chat');
  const chatMessages = document.querySelectorAll('.chat__msg');
  let chatAnimated = false;

  if (chatSection && chatMessages.length) {
    const chatObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !chatAnimated) {
          chatAnimated = true;
          chatMessages.forEach((msg) => {
            const delay = parseInt(msg.dataset.delay, 10) || 0;
            setTimeout(() => msg.classList.add('visible'), delay);
          });
          chatObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    chatObserver.observe(chatSection);
  }

  // ===== FORM → WHATSAPP =====
  const form = document.getElementById('diag-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nome     = form.querySelector('#nome').value.trim();
      const negocio  = form.querySelector('#negocio').value.trim();
      const whatsapp = form.querySelector('#whatsapp').value.trim();
      const dor      = form.querySelector('#dor').value.trim();

      const msg = [
        `Olá, quero um diagnóstico gratuito!`,
        ``,
        `*Nome:* ${nome}`,
        `*Negócio:* ${negocio}`,
        `*WhatsApp:* ${whatsapp}`,
        dor ? `*Maior dor:* ${dor}` : ''
      ].filter(Boolean).join('\n');

      const url = `https://wa.me/5518996950285?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // ===== ANIMATED COUNTERS =====
  const counters = document.querySelectorAll('.counter__value');
  const countersSection = document.getElementById('numeros');

  if (counters.length && countersSection) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach((counter) => {
            const target = parseInt(counter.dataset.target, 10);
            if (target === 0) {
              counter.classList.add('counter__value--pulse');
              return;
            }
            const duration = 1500;
            const step = target / (duration / 16);
            let current = 0;
            const timer = setInterval(() => {
              current += step;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              counter.textContent = Math.floor(current);
            }, 16);
          });
          counterObserver.disconnect();
        }
      });
    }, { threshold: 0.3 });

    counterObserver.observe(countersSection);
  }

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.faq-item__question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isActive = item.classList.contains('active');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('active');
        i.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });
      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ===== EXIT INTENT POPUP =====
  const popup        = document.getElementById('exit-popup');
  const popupClose   = document.getElementById('popup-close');
  const popupDismiss = document.getElementById('popup-dismiss');
  const popupForm    = document.getElementById('popup-form');
  const POPUP_KEY    = 'atm_popup_shown';

  function showPopup() {
    if (!popup || localStorage.getItem(POPUP_KEY)) return;
    popup.classList.add('active');
    popup.setAttribute('aria-hidden', 'false');
    localStorage.setItem(POPUP_KEY, '1');
  }

  function closePopup() {
    if (!popup) return;
    popup.classList.remove('active');
    popup.setAttribute('aria-hidden', 'true');
  }

  if (popup) {
    document.addEventListener('mouseleave', (e) => {
      if (e.clientY <= 0) showPopup();
    });

    setTimeout(showPopup, 25000);

    popupClose   && popupClose.addEventListener('click', closePopup);
    popupDismiss && popupDismiss.addEventListener('click', closePopup);
    popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePopup(); });

    popupForm && popupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome     = popupForm.querySelector('[name="popup-nome"]').value.trim();
      const whatsapp = popupForm.querySelector('[name="popup-whatsapp"]').value.trim();
      const msg = `Olá! Vi a Automatech e quero um diagnóstico gratuito.\n\n*Nome:* ${nome}\n*WhatsApp:* ${whatsapp}`;
      window.open(`https://wa.me/5518996950285?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      closePopup();
    });
  }

  // ===== AGENT MAP =====
  (function () {
    if (window.matchMedia('(max-width: 600px)').matches) return;

    const section   = document.getElementById('agent-map');
    const bgCanvas  = document.getElementById('agent-map-bg');
    const scene     = document.getElementById('agent-map-scene');
    const center    = document.getElementById('agent-map-center');
    const svg       = document.getElementById('agent-map-svg');
    const nodeWraps = scene ? scene.querySelectorAll('.agent-map__node-wrap') : [];

    if (!section || !bgCanvas || !scene || !center || !svg || !nodeWraps.length) return;

    const NS  = 'http://www.w3.org/2000/svg';
    const ctx = bgCanvas.getContext('2d');
    let particles = [];
    let bgRaf;

    function resizeCanvas() {
      bgCanvas.width  = section.offsetWidth;
      bgCanvas.height = section.offsetHeight;
    }

    function initParticles() {
      resizeCanvas();
      particles = Array.from({ length: 65 }, () => ({
        x:  Math.random() * bgCanvas.width,
        y:  Math.random() * bgCanvas.height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r:  Math.random() * 1.3 + 0.4,
      }));
    }

    function drawParticles() {
      ctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > bgCanvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > bgCanvas.height)  p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34,211,238,0.5)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(q.x - p.x, q.y - p.y);
          if (d < 95) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(34,211,238,${0.12 * (1 - d / 95)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      bgRaf = requestAnimationFrame(drawParticles);
    }

    function mid(el) {
      const sr = scene.getBoundingClientRect();
      const er = el.getBoundingClientRect();
      return { x: er.left - sr.left + er.width / 2, y: er.top - sr.top + er.height / 2 };
    }

    function buildLines() {
      svg.innerHTML = '';
      const c = mid(center);

      // SVG gradient defs
      const defs = document.createElementNS(NS, 'defs');

      nodeWraps.forEach((wrap, i) => {
        const n   = mid(wrap);
        const dur = 1.9 + i * 0.18;
        const len = Math.hypot(n.x - c.x, n.y - c.y);
        const coords = [c.x, c.y, n.x, n.y];

        // Per-line gradient (cyan → violet)
        const grad = document.createElementNS(NS, 'linearGradient');
        grad.setAttribute('id', `lg-${i}`);
        grad.setAttribute('gradientUnits', 'userSpaceOnUse');
        grad.setAttribute('x1', c.x); grad.setAttribute('y1', c.y);
        grad.setAttribute('x2', n.x); grad.setAttribute('y2', n.y);
        const s1 = document.createElementNS(NS, 'stop');
        s1.setAttribute('offset', '0%');
        s1.setAttribute('stop-color', '#22D3EE');
        s1.setAttribute('stop-opacity', '0.8');
        const s2 = document.createElementNS(NS, 'stop');
        s2.setAttribute('offset', '100%');
        s2.setAttribute('stop-color', '#6366F1');
        s2.setAttribute('stop-opacity', '0.3');
        grad.appendChild(s1);
        grad.appendChild(s2);
        defs.appendChild(grad);

        // Static base line
        const base = document.createElementNS(NS, 'line');
        ['x1','y1','x2','y2'].forEach((a, j) => base.setAttribute(a, coords[j]));
        base.setAttribute('stroke', `url(#lg-${i})`);
        base.setAttribute('stroke-width', '1');
        base.setAttribute('stroke-opacity', '0.14');
        svg.appendChild(base);

        // Animated draw-on line
        const line = document.createElementNS(NS, 'line');
        ['x1','y1','x2','y2'].forEach((a, j) => line.setAttribute(a, coords[j]));
        line.setAttribute('stroke', `url(#lg-${i})`);
        line.setAttribute('stroke-width', '1.5');
        line.setAttribute('stroke-opacity', '0.6');
        line.style.strokeDasharray = len;
        line.style.strokeDashoffset = len;
        svg.appendChild(line);

        requestAnimationFrame(() => requestAnimationFrame(() => {
          line.style.transition = `stroke-dashoffset 1s cubic-bezier(0.4,0,0.2,1) ${i * 0.14}s`;
          line.style.strokeDashoffset = 0;
        }));

        // Dot 1 — cyan, moves center → node
        const dot = document.createElementNS(NS, 'circle');
        dot.setAttribute('r', '4.5');
        dot.setAttribute('fill', '#22D3EE');
        dot.style.filter = 'drop-shadow(0 0 6px #38BDF8)';
        const motion = document.createElementNS(NS, 'animateMotion');
        motion.setAttribute('path', `M ${c.x},${c.y} L ${n.x},${n.y}`);
        motion.setAttribute('dur', `${dur}s`);
        motion.setAttribute('repeatCount', 'indefinite');
        motion.setAttribute('begin', `${i * 0.4}s`);
        motion.setAttribute('calcMode', 'linear');
        dot.appendChild(motion);
        svg.appendChild(dot);

        // Dot 2 — violet, offset by half duration for continuous flow
        const dot2 = document.createElementNS(NS, 'circle');
        dot2.setAttribute('r', '3');
        dot2.setAttribute('fill', '#6366F1');
        dot2.style.filter = 'drop-shadow(0 0 5px #6366F1)';
        const motion2 = document.createElementNS(NS, 'animateMotion');
        motion2.setAttribute('path', `M ${c.x},${c.y} L ${n.x},${n.y}`);
        motion2.setAttribute('dur', `${dur}s`);
        motion2.setAttribute('repeatCount', 'indefinite');
        motion2.setAttribute('begin', `${i * 0.4 + dur / 2}s`);
        motion2.setAttribute('calcMode', 'linear');
        dot2.appendChild(motion2);
        svg.appendChild(dot2);
      });

      svg.insertBefore(defs, svg.firstChild);
    }

    const obs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        initParticles();
        drawParticles();
        buildLines();
        obs.disconnect();
      }
    }, { threshold: 0.2 });

    obs.observe(section);

    window.addEventListener('resize', () => {
      if (particles.length) {
        cancelAnimationFrame(bgRaf);
        resizeCanvas();
        drawParticles();
      }
    }, { passive: true });
  })();

  // ===== HEADER SCROLL EFFECT =====
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.background = window.scrollY > 100
        ? 'rgba(5, 7, 13, 0.96)'
        : 'rgba(5, 7, 13, 0.82)';
    }, { passive: true });
  }

  // ===== MOUSE GLOW ON CARDS =====
  (function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const glowCards = document.querySelectorAll('.niche-card, .service-card');

    glowCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
        const y = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
        card.style.setProperty('--mouse-x', `${x}%`);
        card.style.setProperty('--mouse-y', `${y}%`);
      }, { passive: true });

      card.addEventListener('mouseleave', () => {
        card.style.setProperty('--mouse-x', '50%');
        card.style.setProperty('--mouse-y', '50%');
      });
    });
  })();

  // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
