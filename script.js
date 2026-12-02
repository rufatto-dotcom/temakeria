// Cardápio (dados ilustrativos — trocar pelos reais quando o cliente enviar)
const MENU = [
  {
    id: "temakis",
    nome: "Temakis",
    itens: [
      { nome: "Salmão", desc: "Salmão fresco, arroz e cebolinha.", preco: 29.9 },
      { nome: "Salmão completo", desc: "Salmão, cream cheese e cebolinha.", preco: 32.9, selo: "o mais pedido" },
      { nome: "Hot", desc: "Empanado e frito, com cream cheese e tarê.", preco: 31.9 },
      { nome: "Atum", desc: "Atum em cubos com gergelim e shoyu.", preco: 33.9 },
      { nome: "Skin", desc: "Pele de salmão grelhada e crocante.", preco: 24.9 },
      { nome: "Califórnia", desc: "Kani, manga e pepino.", preco: 26.9, selo: "sem peixe cru" },
    ],
  },
  {
    id: "combinados",
    nome: "Combinados",
    itens: [
      { nome: "Combinado 20 peças", desc: "Sashimi, niguiri, uramaki e hossomaki.", preco: 69.9 },
      { nome: "Combinado 40 peças", desc: "Seleção do sushiman, serve duas pessoas.", preco: 129.9 },
      { nome: "Hot roll (15 peças)", desc: "Com cream cheese e tarê.", preco: 44.9 },
      { nome: "Sashimi de salmão", desc: "10 fatias.", preco: 49.9 },
    ],
  },
  {
    id: "quentes",
    nome: "Quentes",
    itens: [
      { nome: "Yakisoba", desc: "Legumes com carne ou frango.", preco: 36.9 },
      { nome: "Guioza (6 un.)", desc: "Pastel japonês de carne suína.", preco: 24.9 },
      { nome: "Harumaki (4 un.)", desc: "Rolinho de legumes.", preco: 19.9 },
    ],
  },
  {
    id: "bebidas",
    nome: "Bebidas",
    itens: [
      { nome: "Suco natural", desc: "Laranja, limão ou maracujá.", preco: 9.9 },
      { nome: "Chá verde gelado", desc: "Feito na casa.", preco: 8.9 },
      { nome: "Refrigerante lata", desc: "350 ml.", preco: 6.9 },
      { nome: "Água", desc: "Com ou sem gás.", preco: 4.9 },
    ],
  },
];

const brl = (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: 2 });

document.getElementById("cat-nav").innerHTML = MENU
  .map((c) => `<a href="#cat-${c.id}">${c.nome}</a>`)
  .join("");

document.getElementById("menu").innerHTML = MENU
  .map((c) => `
    <section class="menu-cat" id="cat-${c.id}">
      <h3>${c.nome}</h3>
      <ul>
        ${c.itens.map((i) => `
          <li>
            <div class="menu-row">
              <span>${i.nome}${i.selo ? `<span class="selo">${i.selo}</span>` : ""}</span>
              <span class="dots"></span>
              <span class="preco">${brl(i.preco)}</span>
            </div>
            <p>${i.desc}</p>
          </li>`).join("")}
      </ul>
    </section>`)
  .join("");

// Menu mobile
const toggle = document.getElementById("nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Aberto / fechado agora ([abre, fecha] por dia; 0 = domingo)
const HORARIOS = { 0: [18, 23], 1: [18, 23], 2: [18, 23], 3: [18, 23], 4: [18, 23], 5: [18, 24], 6: [18, 24] };
const now = new Date();
const [abre, fecha] = HORARIOS[now.getDay()];
const h = now.getHours() + now.getMinutes() / 60;
const aberto = h >= abre && h < fecha;
const status = document.getElementById("status");
status.textContent = aberto ? "● Aberto agora" : `● Fechado agora · abre às ${abre}h`;
status.classList.add(aberto ? "open" : "closed");

document.getElementById("year").textContent = now.getFullYear();
