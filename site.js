/* Relógio da abertura e conversa de exemplo por ramo */
(() => {
  const cine = document.querySelector(".cine");
  const relogio = document.querySelector(".relogio");
  if (cine && relogio) {
    // [progresso do filme, minutos do dia]: parado em 02:47 enquanto o celular toca, depois amanhece
    const pontos = [[0, 167], [0.45, 167], [0.74, 345], [0.86, 420], [1, 480]];
    cine.addEventListener("cine:progresso", ({ detail: p }) => {
      let k = 0;
      while (k < pontos.length - 2 && p > pontos[k + 1][0]) k++;
      const [a, b] = [pontos[k], pontos[k + 1]];
      const min = Math.round(a[1] + (b[1] - a[1]) * ((p - a[0]) / (b[0] - a[0])));
      relogio.textContent = `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
      relogio.classList.toggle("claro", p > 0.76 || (p > 0.46 && p < 0.59)); // fundo claro: texto escuro
      cine.classList.toggle("manha", p > 0.76);
    });
  }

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
