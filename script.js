const pecas = [
  { id: 1, nome: "Bloco 2x4 Vermelho", cor: "#ff4d4d", preco: "R$ 2,50" },
  { id: 2, nome: "Bloco 2x4 Azul", cor: "#2196f3", preco: "R$ 2,50" },
  { id: 3, nome: "Bloco 2x4 Amarelo", cor: "#ffeb3b", preco: "R$ 2,50" },
  { id: 4, nome: "Bloco 2x4 Verde", cor: "#4caf50", preco: "R$ 2,50" },
  { id: 5, nome: "Bloco 2x4 Branco", cor: "#eee", preco: "R$ 2,50" },
  { id: 6, nome: "Bloco 2x4 Preto", cor: "#111", preco: "R$ 2,50" },
  { id: 7, nome: "Placa 4x8 Vermelha", cor: "#ff4d4d", preco: "R$ 6,00" },
  { id: 8, nome: "Placa 4x8 Azul", cor: "#2196f3", preco: "R$ 6,00" },
  { id: 9, nome: "Rodinha Peça Móvel", cor: "#111", preco: "R$ 3,50" },
];

let carrinho = 0;

const grid = document.getElementById("pecasGrid");
const cartCount = document.getElementById("cartCount") || document.querySelector(".cart-count");

pecas.forEach((p) => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="brick-icone" style="background:${p.cor}"></div>
    <h3>${p.nome}</h3>
    <p>${p.preco}</p>
    <button class="add" data-id="${p.id}">Adicionar ao carrinho</button>
  `;
  grid.appendChild(card);
});

grid.addEventListener("click", (e) => {
  if (e.target.classList.contains("add")) {
    carrinho++;
    cartCount.textContent = carrinho;
    e.target.textContent = "Adicionado!";
    e.target.disabled = true;
    setTimeout(() => {
      e.target.textContent = "Adicionar ao carrinho";
      e.target.disabled = false;
    }, 1200);
  }
});

// Menu mobile simples
const toggle = document.getElementById("menuToggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const vis = links.style.display === "flex";
  links.style.display = vis ? "none" : "flex";
  links.style.flexDirection = "column";
  links.style.position = "absolute";
  links.style.top = "100%";
  links.style.left = "0";
  links.style.right = "0";
  links.style.background = "#fff";
  links.style.padding = "1rem";
  links.style.borderTop = "1px solid #eee";
});