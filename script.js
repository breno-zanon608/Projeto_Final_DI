/* Dados de exemplo: x e y são porcentagens sobre a imagem do mapa.
   AJUSTE as posições e os textos conforme a sua pesquisa. */
const itens = [
  { id: "a1", cat: "animal", nome: "Urso Bharati (lendário)", x: 77, y: 20, desc: "Animal lendário de região montanhosa.", local: "Na clareira ao norte de O’Creagh’s Run (Grizzlies East, Ambarino)." },
  { id: "a2", cat: "animal", nome: "Tatanka (lendário)", x: 47, y: 69, desc: "Bisão lendário das planícies.", local: "Descampado Hennigan, sul do Riacho Stillwater (Nova Hanover)." },
  { id: "a3", cat: "animal", nome: "Jacaré (lendário)", x: 82, y: 48, desc: "Jacaré albino do pântano.", local: "Ao sul de Lagras, no pântano de Bayou Nwa (Lemoyne)." },
  
  
  
  { id: "a4", cat: "animal", nome: "Castor(lendário)  ",x: 85, y:32 , desc: "Castor lendário do lago  ", local: " New Hanover (sudeste de Lagoa Elysian)." },
  { id: "a5", cat: "animal", nome: "Javali (lendário)  ",x: 84, y:44 , desc: "Javali lendário de Leymone   ", local: "Lemoyne (noroeste do Pântano Bluewater)  "},
  { id:"a6", cat: "animal", nome:  "Lobo (lendário)   ",x:64, y:19 , desc: "Lobo lendário da fonte  ", local:" Ambarino (Fonte Cotorra)  "},


    

  
  { id: "w1", cat: "arma", nome:  "Revólver de Otis Miller   ",x:28, y:62 , desc: "Revólver que só pode ser adquirido após o epílogo.", local:"New Austin "},
  { id: "w2", cat: "arma", nome:  "Espada Pirata   ",x:81, y:58 , desc: "Espada quebrada de pirata ", local:"Bayou Nwa  "},
  { id: "w3", cat: "arma", nome: "Revólver de ação dupla", x:76.6, y: 43, desc: "Revólver com atributos equilibrados", local:"Lemoyne"},
  { id: "w4", cat: "arma", nome: "Rifle De Repetição", x:75.5, y: 55, desc: "Lancaster de repetição, semi automática", local:"Lemoyne"},
  { id: "w5", cat: "arma", nome: "Shotgun Automática", x:61, y: 18.5, desc: "Shotgun encontrada em um porão", local:"Ambarino"},
  { id: "w6", cat: "arma", nome: "Revólver do Micah Bell", x:49, y: 23.5, desc: "Revólver do ex membro da gangue ", local:"Lemoyne"},
  { id: "w7", cat: "arma", nome: "Faca feito de chifre", x:42.5, y: 30, desc: "Faca encontrada no cadáver de um urso ", local:"West Elizabeth"},
  { id: "w8", cat: "arma", nome: "Shotgun de 2 disparos", x:90, y: 19.5, desc: "Shotgun de curta distância.", local:"Annesburg"},




  { id: "m1", cat: "missao", nome: "Missão secundária dos pistoleiros lendários", x: 60, y: 30, desc: "Missão que garante armas com visuais únicos.", local: "Bar de Valentine" },

  { id: "c1", cat: "cidade", nome: "Valentine", x: 59, y: 32, desc: "Cidade pecuária e ponto de partida do Capítulo 2.", local: "Heartlands" },
  { id: "c2", cat: "cidade", nome: "Saint Denis", x: 85, y: 55, desc: "Maior cidade do jogo, industrial e movimentada.", local: "Lemoyne" },
  { id: "c3", cat: "cidade", nome: "Blackwater", x: 54, y: 55, desc: "Cidade em expansão, no Capítulo 1 e no epílogo.", local: "West Elizabeth" },
  { id: "c4", cat: "cidade", nome: "Rhodes", x: 73.9, y: 55, desc: "Cidade governada pelas famílias Gray e Braithwaite, ponto de partida do capítulo 3 .", local: "Scarlett Meadows" },
  { id: "c5", cat: "cidade", nome: "Annesburg", x: 89, y: 25, desc: "Cidade construída ao redor do crescimento ferroviário.", local: "Roanoke Valley" }
];
const icone = { animal: "A", arma: "W", missao: "!", cidade: "C" };
const nomeCat = { animal: "Animal lendário", arma: "Arma", missao: "Missão secundária", cidade: "Cidade" };

const $ = (s) => document.querySelector(s);
let catAtual = "todos";
let feitos = {};
try { feitos = JSON.parse(localStorage.getItem("feitos")) || {}; } catch (e) {}

document.addEventListener("DOMContentLoaded", () => {
  /* Marcadores */
  const area = $("#mapa-area");
  itens.forEach((i) => {
    const b = document.createElement("button");
    b.className = "marcador"; b.dataset.id = i.id;
    b.style.left = i.x + "%"; b.style.top = i.y + "%";
    b.setAttribute("aria-label", `${nomeCat[i.cat]}: ${i.nome}`);
    b.innerHTML = `<span class="pin ${i.cat}"><span>${icone[i.cat]}</span></span>`;
    b.addEventListener("click", () => mostrar(i));
    area.appendChild(b);
  });

  /* Zoom e arrastar no mapa */
  const caixa = document.querySelector(".mapa-caixa");
  let z = 1, px = 0, py = 0, arr = null, moveu = false;

  const aplicarZoom = () => {
    const w = area.offsetWidth, h = area.offsetHeight;
    px = Math.min(0, Math.max(w - w * z, px));
    py = Math.min(0, Math.max(h - h * z, py));
    area.style.transform = `translate(${px}px, ${py}px) scale(${z})`;
    area.style.setProperty("--inv", 1 / z); /* mantém os ícones com o mesmo tamanho */
  };
  const dar = (novo, cx, cy) => {
    novo = Math.min(4, Math.max(1, novo));
    px = cx - (cx - px) * (novo / z);
    py = cy - (cy - py) * (novo / z);
    z = novo;
    aplicarZoom();
  };

  caixa.addEventListener("wheel", (e) => {
    if (z === 1 && e.deltaY > 0) return; /* sem zoom, deixa a página rolar */
    e.preventDefault();
    const r = caixa.getBoundingClientRect();
    dar(z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });

  caixa.addEventListener("pointerdown", (e) => {
    arr = { x: e.clientX - px, y: e.clientY - py, sx: e.clientX, sy: e.clientY };
    moveu = false;
  });
  window.addEventListener("pointermove", (e) => {
    if (!arr || z === 1) return;
    if (Math.abs(e.clientX - arr.sx) + Math.abs(e.clientY - arr.sy) > 5) moveu = true;
    if (moveu) { px = e.clientX - arr.x; py = e.clientY - arr.y; aplicarZoom(); }
  });
  window.addEventListener("pointerup", () => (arr = null));
  caixa.addEventListener("click", (e) => {
    if (moveu) { e.stopPropagation(); e.preventDefault(); moveu = false; } /* arrastar não abre marcador */
  }, true);

  /* Checklist */
  const lista = $("#checklist");
  itens.filter((i) => i.cat !== "cidade").forEach((i) => {
    const li = document.createElement("li");
    li.innerHTML = `<label><input type="checkbox" data-id="${i.id}"> ${i.nome}</label>`;
    const c = li.querySelector("input");
    c.checked = !!feitos[i.id];
    c.addEventListener("change", () => {
      feitos[i.id] = c.checked;
      try { localStorage.setItem("feitos", JSON.stringify(feitos)); } catch (e) {}
      atualizar();
    });
    lista.appendChild(li);
  });

  /* Abas e pesquisa */
  document.querySelectorAll(".abas button").forEach((b) =>
    b.addEventListener("click", () => {
      catAtual = b.dataset.cat;
      document.querySelectorAll(".abas button").forEach((x) => x.setAttribute("aria-selected", x === b));
      atualizar();
    })
  );
  $("#pesquisa").addEventListener("input", atualizar);

  /* Carrossel */
  let n = 0;
  const destaques = itens.filter((i) => i.cat === "animal" || i.cat === "missao");
  const slide = $("#slide");
  const desenhar = () => {
    const i = destaques[n];
    slide.innerHTML = `<img src="images/${i.id}.jpg" alt="Imagem de ${i.nome}" width="480" height="300">
      <div><h3>${i.nome}</h3><p>${i.desc}</p><p><strong>Local:</strong> ${i.local}</p></div>`;
  };
  $("#ant").addEventListener("click", () => { n = (n - 1 + destaques.length) % destaques.length; desenhar(); });
  $("#prox").addEventListener("click", () => { n = (n + 1) % destaques.length; desenhar(); });
  desenhar();

 
  let g = 0;
  const mostrarFoto = () => {
    const f = fotos[g];
    $("#galeria-img").src = f.src; $("#galeria-img").alt = f.alt;
    $("#galeria-legenda").textContent = f.legenda;
    $("#galeria-contador").textContent = `(${g + 1} de ${fotos.length})`;
  };
  $("#g-ant").addEventListener("click", () => { g = (g - 1 + fotos.length) % fotos.length; mostrarFoto(); });
  $("#g-prox").addEventListener("click", () => { g = (g + 1) % fotos.length; mostrarFoto(); });
  mostrarFoto();

  /* Formulário (demonstração, sem servidor) */
  $("#form").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#retorno").textContent = "Mensagem enviada com sucesso. Obrigado pelo contato!";
    e.target.reset();
  });

  atualizar();
});

function mostrar(i) {
  $("#info").innerHTML = `<h3>${i.nome}</h3><p><strong>${nomeCat[i.cat]}</strong></p>
    <p>${i.desc}</p><p><strong>Localização:</strong> ${i.local}</p>`;
}

function atualizar() {
  const q = $("#pesquisa").value.trim().toLowerCase();
  itens.forEach((i) => {
    const ok = (catAtual === "todos" || i.cat === catAtual) && i.nome.toLowerCase().includes(q);
    const m = document.querySelector(`.marcador[data-id="${i.id}"]`);
    m.hidden = !ok;
    m.classList.toggle("feito", !!feitos[i.id]);
  });
  const lista = itens.filter((i) => i.cat !== "cidade");
  const feitosN = lista.filter((i) => feitos[i.id]).length;
  $("#progresso").textContent = `${feitosN} de ${lista.length} concluídos`;
}
