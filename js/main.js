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
