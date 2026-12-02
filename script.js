// Cardápio (dados ilustrativos — trocar pelos reais quando o cliente enviar)
const MENU = {
  temakis: [
    { nome: "Temaki Salmão", desc: "Salmão fresco, arroz e cebolinha.", preco: 29.9, tag: "Mais pedido" },
    { nome: "Temaki Salmão Completo", desc: "Salmão, cream cheese e cebolinha.", preco: 32.9 },
    { nome: "Temaki Hot", desc: "Empanado e frito, com cream cheese e tarê.", preco: 31.9 },
    { nome: "Temaki Atum", desc: "Atum fresco em cubos com gergelim.", preco: 33.9 },
    { nome: "Temaki Skin", desc: "Pele de salmão crocante com tarê.", preco: 24.9 },
    { nome: "Temaki Califórnia", desc: "Kani, manga e pepino.", preco: 26.9, tag: "Sem peixe cru" },
  ],
  combinados: [
    { nome: "Combinado 20 peças", desc: "Sashimi, niguiri, uramaki e hossomaki.", preco: 69.9 },
    { nome: "Combinado 40 peças", desc: "Seleção do chef para duas pessoas.", preco: 129.9, tag: "Para dividir" },
    { nome: "Combo Hot", desc: "15 peças de hot roll com tarê.", preco: 44.9 },
    { nome: "Sashimi Salmão", desc: "10 fatias de salmão fresco.", preco: 49.9 },
  ],
  quentes: [
    { nome: "Yakisoba", desc: "Macarrão, legumes e carne ou frango.", preco: 36.9 },
    { nome: "Guioza (6 un.)", desc: "Pastel japonês de carne suína.", preco: 24.9 },
    { nome: "Harumaki (4 un.)", desc: "Rolinho primavera de legumes.", preco: 19.9 },
    { nome: "Ebi Furai", desc: "Camarão empanado com molho especial.", preco: 39.9 },
  ],
  bebidas: [
    { nome: "Refrigerante lata", desc: "350 ml.", preco: 6.9 },
    { nome: "Suco natural", desc: "Laranja, limão ou maracujá.", preco: 9.9 },
    { nome: "Chá gelado", desc: "Chá verde com limão.", preco: 8.9 },
    { nome: "Água", desc: "Com ou sem gás.", preco: 4.9 },
  ],
};

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const list = document.getElementById("menu-list");

function renderMenu(cat) {
  list.innerHTML = MENU[cat]
    .map((item, i) => `
      <li class="menu-item" style="animation-delay:${i * 40}ms">
        <div>
          <h3>${item.nome}${item.tag ? `<span class="tag">${item.tag}</span>` : ""}</h3>
          <p>${item.desc}</p>
        </div>
        <span class="price">${brl.format(item.preco)}</span>
      </li>`)
    .join("");
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("is-active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");
    renderMenu(tab.dataset.cat);
  });
});
renderMenu("temakis");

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

// Header com fundo ao rolar
const header = document.getElementById("site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Aberto / fechado agora (horários em [abre, fecha] por dia da semana; 0 = domingo)
const HORARIOS = { 0: [18, 23], 1: [18, 23], 2: [18, 23], 3: [18, 23], 4: [18, 23], 5: [18, 24], 6: [18, 24] };
const status = document.getElementById("status");
const now = new Date();
const [abre, fecha] = HORARIOS[now.getDay()];
const h = now.getHours() + now.getMinutes() / 60;
const aberto = h >= abre && h < fecha;
status.textContent = aberto ? "Aberto agora" : "Fechado agora";
status.classList.add(aberto ? "open" : "closed");

document.getElementById("year").textContent = now.getFullYear();
