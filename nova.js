/* Abertura nova: o vídeo do robô toca uma vez, sem som, e para no último quadro.
   Carrega só o vídeo da tela em uso. Com "reduzir movimento" ou autoplay bloqueado, mostra o quadro final. */
(() => {
  const v = document.querySelector(".abertura-video");
  if (!v) return;
  const final = v.dataset.final;
  const mostrarFinal = () => {
    v.removeAttribute("src");
    v.load();
    v.poster = final;
  };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { v.poster = final; return; }

  v.muted = true;
  v.playsInline = true;
  v.src = matchMedia("(max-width: 760px)").matches ? v.dataset.celular : v.dataset.desktop;
  v.addEventListener("error", mostrarFinal, { once: true });
  v.addEventListener("ended", () => { v.poster = final; }, { once: true }); // fica parado no último quadro
  const tocar = v.play();
  if (tocar && tocar.catch) tocar.catch(mostrarFinal);

  // Toca de novo quando a pessoa sai da abertura e volta: o vídeo precisa ter terminado,
  // sumido quase todo da tela e voltar a aparecer bem.
  let saiu = false;
  new IntersectionObserver((entradas) => {
    const e = entradas[0];
    if (!v.getAttribute("src")) return; // caiu no quadro final por erro ou bloqueio
    if (e.intersectionRatio < 0.15) { if (v.ended) saiu = true; return; }
    if (saiu && e.intersectionRatio >= 0.6) {
      saiu = false;
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }, { threshold: [0, 0.15, 0.6] }).observe(v);
})();
