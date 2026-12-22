/* Conversa de exemplo por ramo */
(() => {
  const botoes = [...document.querySelectorAll(".ramo")];
  const papos = [...document.querySelectorAll(".papos .papo")];
  const nome = document.querySelector("[data-ramo-nome]");
  const hora = document.querySelector("[data-ramo-hora]");
  const link = document.querySelector("[data-ramo-link]");
  const escolher = (ramo) => {
    botoes.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ramo === ramo)));
    papos.forEach((p) => {
      const ativo = p.dataset.ramo === ramo;
      p.classList.toggle("ativo", ativo);
      if (!ativo) return;
      nome.textContent = p.dataset.nome;
      hora.textContent = p.dataset.hora;
      const texto = `Olá! Tenho uma ${ramo} e quero saber como funciona o atendimento automático pelo WhatsApp.`;
      link.href = `https://wa.me/${window.SITE.whatsapp.numero}?text=${encodeURIComponent(texto)}`;
    });
  };
  botoes.forEach((b) => b.addEventListener("click", () => escolher(b.dataset.ramo)));
  if (botoes.length) escolher(botoes[0].dataset.ramo);
})();
