document.addEventListener('DOMContentLoaded', () => {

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

      const nome = form.querySelector('#nome').value.trim();
      const negocio = form.querySelector('#negocio').value.trim();
      const whatsapp = form.querySelector('#whatsapp').value.trim();
      const dor = form.querySelector('#dor').value.trim();

      const msg = [
        `Olá, quero um diagnóstico gratuito!`,
        ``,
        `*Nome:* ${nome}`,
        `*Negócio:* ${negocio}`,
        `*WhatsApp:* ${whatsapp}`,
        dor ? `*Maior dor:* ${dor}` : ''
      ].filter(Boolean).join('\n');

      const url = `https://wa.me/5518996950285?text=${encodeURIComponent(msg)}`;
      window.open(url, '_blank');
    });
  }

  // ===== ANIMATED COUNTERS =====
  const counters = document.querySelectorAll('.counter__value');
  let countersTriggered = false;

  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersTriggered) {
          countersTriggered = true;
          counters.forEach((counter) => {
            const target = parseInt(counter.dataset.target, 10);
            if (target === 0) return;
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
    }, { threshold: 0.4 });

    counters.forEach((c) => counterObserver.observe(c));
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
  const popup = document.getElementById('exit-popup');
  const popupClose = document.getElementById('popup-close');
  const popupDismiss = document.getElementById('popup-dismiss');
  const popupForm = document.getElementById('popup-form');
  const POPUP_KEY = 'atm_popup_shown';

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

    popupClose && popupClose.addEventListener('click', closePopup);
    popupDismiss && popupDismiss.addEventListener('click', closePopup);
    popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); });

    popupForm && popupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = popupForm.querySelector('[name="popup-nome"]').value.trim();
      const whatsapp = popupForm.querySelector('[name="popup-whatsapp"]').value.trim();
      const msg = `Olá! Vi a Automatech e quero um diagnóstico gratuito.\n\n*Nome:* ${nome}\n*WhatsApp:* ${whatsapp}`;
      window.open(`https://wa.me/5518996950285?text=${encodeURIComponent(msg)}`, '_blank');
      closePopup();
    });
  }

  // ===== HEADER SCROLL EFFECT =====
  const header = document.getElementById('header');
  if (header) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      if (currentScroll > 100) {
        header.style.background = 'rgba(12, 17, 23, 0.95)';
      } else {
        header.style.background = 'rgba(12, 17, 23, 0.85)';
      }
      lastScroll = currentScroll;
    }, { passive: true });
  }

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
