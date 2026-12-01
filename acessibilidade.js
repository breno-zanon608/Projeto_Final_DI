/* Painel de acessibilidade, compartilhado por todas as páginas */
(function () {
  const raiz = document.documentElement;
  let s = { tema: null, fonte: 100, contraste: false, legivel: false, espacado: false, calmo: false };
  try { Object.assign(s, JSON.parse(localStorage.getItem("a11y")) || {}); } catch (e) {}
  if (!s.tema) s.tema = matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";

  const topo = document.querySelector(".topo");
  const abrir = document.createElement("button");
  abrir.className = "btn"; abrir.type = "button";
  abrir.setAttribute("aria-expanded", "false"); abrir.setAttribute("aria-controls", "painel-a11y");
  abrir.textContent = "Acessibilidade";

  const p = document.createElement("section");
  p.id = "painel-a11y"; p.hidden = true; p.className = "painel-a11y";
  p.setAttribute("aria-label", "Opções de acessibilidade");
  p.innerHTML = `
    <h2>Acessibilidade</h2>
    <div class="a11y-linha"><span>Tema</span><button type="button" class="btn" data-a="tema"></button></div>
    <div class="a11y-linha"><span>Fonte: <strong id="a11y-pct"></strong></span>
      <span><button type="button" class="btn" data-a="menos" aria-label="Diminuir fonte">A−</button>
      <button type="button" class="btn" data-a="mais" aria-label="Aumentar fonte">A+</button></span></div>
    <label class="a11y-op"><input type="checkbox" data-o="contraste"> Alto contraste</label>
    <label class="a11y-op"><input type="checkbox" data-o="legivel"> Fonte simples (sem serifa)</label>
    <label class="a11y-op"><input type="checkbox" data-o="espacado"> Mais espaço entre linhas e letras</label>
    <label class="a11y-op"><input type="checkbox" data-o="calmo"> Reduzir animações</label>
    <button type="button" class="btn" data-a="reset">Restaurar padrão</button>`;
  if (topo) topo.appendChild(abrir);
  document.body.appendChild(p);

  function aplicar() {
    raiz.dataset.tema = s.tema;
    raiz.style.fontSize = s.fonte + "%";
    raiz.classList.toggle("alto-contraste", s.contraste);
    raiz.classList.toggle("fonte-legivel", s.legivel);
    raiz.classList.toggle("espacado", s.espacado);
    raiz.classList.toggle("sem-animacao", s.calmo);
    p.querySelector('[data-a="tema"]').textContent = s.tema === "escuro" ? "Usar modo claro" : "Usar modo escuro";
    p.querySelector("#a11y-pct").textContent = s.fonte + "%";
    p.querySelectorAll("[data-o]").forEach((c) => (c.checked = !!s[c.dataset.o]));
    try { localStorage.setItem("a11y", JSON.stringify(s)); } catch (e) {}
  }
  const fechar = () => { p.hidden = true; abrir.setAttribute("aria-expanded", "false"); abrir.focus(); };

  abrir.addEventListener("click", () => {
    p.hidden = !p.hidden;
    abrir.setAttribute("aria-expanded", String(!p.hidden));
  });
  p.addEventListener("click", (e) => {
    const a = e.target.dataset.a;
    if (a === "tema") s.tema = s.tema === "escuro" ? "claro" : "escuro";
    if (a === "mais") s.fonte = Math.min(160, s.fonte + 10);
    if (a === "menos") s.fonte = Math.max(90, s.fonte - 10);
    if (a === "reset") s = { tema: s.tema, fonte: 100, contraste: false, legivel: false, espacado: false, calmo: false };
    if (a) aplicar();
  });
  p.addEventListener("change", (e) => { if (e.target.dataset.o) { s[e.target.dataset.o] = e.target.checked; aplicar(); } });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !p.hidden) fechar(); });
  aplicar();
})();
