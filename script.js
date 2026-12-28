const produtos = [
  {
    id: 1,
    nome: "Bloco 2x4 Vermelho",
    categoria: "blocos",
    preco: 2.50,
    imagem: "https://images.unsplash.com/photo-1616777879874-721d756279e3?w=400&h=300&fit=crop",
    destaque: true
  },
  {
    id: 2,
    nome: "Bloco 2x4 Azul",
    categoria: "blocos",
    preco: 2.50,
    imagem: "https://images.unsplash.com/photo-1588732679941-75596ed18456?w=400&h=300&fit=crop",
    destaque: true
  },
  {
    id: 3,
    nome: "Bloco 2x4 Amarelo",
    categoria: "blocos",
    preco: 2.50,
    imagem: "https://images.unsplash.com/photo-1533746330696-71a6c51397c4?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 4,
    nome: "Bloco 2x4 Verde",
    categoria: "blocos",
    preco: 2.50,
    imagem: "https://images.unsplash.com/photo-1550684878-fd3e2269050c?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 5,
    nome: "Placa 4x8 Vermelha",
    categoria: "placas",
    preco: 6.00,
    imagem: "https://images.unsplash.com/photo-1591637718065-8e0e2e12cf47?w=400&h=300&fit=crop",
    destaque: true
  },
  {
    id: 6,
    nome: "Placa 4x8 Azul",
    categoria: "placas",
    preco: 6.00,
    imagem: "https://images.unsplash.com/photo-1577246192469-69a9673b4f2a?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 7,
    nome: "Rodinha Móvel",
    categoria: "rodas",
    preco: 3.50,
    imagem: "https://images.unsplash.com/photo-1584599332117-435869866cd3?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 8,
    nome: "Peça Especial Estrela",
    categoria: "especiais",
    preco: 4.00,
    imagem: "https://images.unsplash.com/photo-1606949752350-6d22a140183a?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 9,
    nome: "Bloco 2x4 Preto",
    categoria: "blocos",
    preco: 2.50,
    imagem: "https://images.unsplash.com/photo-1515484215201-190004706910?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 10,
    nome: "Placa 4x8 Verde",
    categoria: "placas",
    preco: 6.00,
    imagem: "https://images.unsplash.com/photo-1527843476980-7e2040723ff9?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 11,
    nome: "Bloco 2x2 Branco",
    categoria: "blocos",
    preco: 1.80,
    imagem: "https://images.unsplash.com/photo-1593579099695-52169397d8b8?w=400&h=300&fit=crop",
    destaque: false
  },
  {
    id: 12,
    nome: "Eixo com Rodas Duplas",
    categoria: "rodas",
    preco: 5.00,
    imagem: "https://images.unsplash.com/photo-1531027124269-4e7b0383d546?w=400&h=300&fit=crop",
    destaque: false
  }
];

let carrinho = [];
let filtroAtual = "todos";

const grid = document.getElementById("productGrid");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const toast = document.getElementById("toast");
const toastMsg = document.getElementById("toastMsg");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchBtn = document.querySelector(".search-btn");
const searchOverlay = document.getElementById("searchOverlay");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

// Formatar preço
function formatPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

// Renderizar produtos
function renderProdutos() {
  grid.innerHTML = "";

  const filtrados = filtroAtual === "todos"
    ? produtos
    : produtos.filter(p => p.categoria === filtroAtual);

  filtrados.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-imagem">
        ${p.destaque ? '<span class="product-tag">Destaque</span>' : ""}
        <img src="${p.imagem}" alt="${p.nome}" loading="lazy" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22300%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%23ddd%22/><text x=%2250%25%22 y=%2250%25%22 dy=%22.3em%22 text-anchor=%22middle%22 font-family=%22Arial%22 font-size=%2214%22 fill=%22%23999%22>Imagem indispon%C3%ADvel</text></svg>'">
      </div>
      <div class="product-info">
        <span class="product-categoria">${p.categoria}</span>
        <h3>${p.nome}</h3>
        <div class="product-preco">${formatPreco(p.preco)}</div>
        <div class="product-actions">
          <button class="btn-add" data-id="${p.id}">Adicionar</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Adicionar eventos aos botões
  grid.querySelectorAll(".btn-add").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = parseInt(e.target.dataset.id);
      adicionarAoCarrinho(id);
    });
  });
}

// Carrinho
function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  const existente = carrinho.find(item => item.id === id);

  if (existente) {
    existente.qty++;
  } else {
    carrinho.push({ ...produto, qty: 1 });
  }

  atualizarCarrinho();
  mostrarToast(`${produto.nome} adicionado ao carrinho!`);
  abrirCarrinho();
}

function removerDoCarrinho(id) {
  carrinho = carrinho.filter(item => item.id !== id);
  atualizarCarrinho();
}

function alterarQtd(id, delta) {
  const item = carrinho.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removerDoCarrinho(id);
  } else {
    atualizarCarrinho();
  }
}

function atualizarCarrinho() {
  // Contador
  const totalItens = carrinho.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = totalItens;
  cartCount.style.display = totalItens > 0 ? "flex" : "none";

  // Itens
  cartItems.innerHTML = "";
  let total = 0;

  carrinho.forEach(item => {
    total += item.preco * item.qty;
    const el = document.createElement("div");
    el.className = "cart-item";
    el.innerHTML = `
      <img src="${item.imagem}" alt="${item.nome}" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%23ddd%22/></svg>'">
      <div class="cart-item-info">
        <h4>${item.nome}</h4>
        <span class="cart-item-preco">${formatPreco(item.preco)}</span>
        <div class="cart-item-qty">
          <button data-id="${item.id}" data-delta="-1">−</button>
          <span>${item.qty}</span>
          <button data-id="${item.id}" data-delta="1">+</button>
        </div>
      </div>
    `;
    cartItems.appendChild(el);
  });

  // Remover item (clique no nome ou area)
  cartItems.querySelectorAll(".cart-item h4").forEach(el => {
    el.style.cursor = "pointer";
    el.addEventListener("click", () => {
      const nome = el.textContent;
      const id = carrinho.find(i => i.nome === nome).id;
      removerDoCarrinho(id);
    });
  });

  // Quantidade
  cartItems.querySelectorAll(".cart-item-qty button").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const delta = parseInt(btn.dataset.delta);
      alterarQtd(id, delta);
    });
  });

  cartTotal.textContent = formatPreco(total);
}

function abrirCarrinho() {
  cartDrawer.classList.add("open");
  cartBackdrop.classList.add("open");
}

function fecharCarrinho() {
  cartDrawer.classList.remove("open");
  cartBackdrop.classList.remove("open");
}

cartBtn.addEventListener("click", abrirCarrinho);
closeCart.addEventListener("click", fecharCarrinho);
cartBackdrop.addEventListener("click", fecharCarrinho);

checkoutBtn.addEventListener("click", () => {
  if (carrinho.length === 0) {
    mostrarToast("Seu carrinho está vazio!");
    return;
  }
  const itens = carrinho.map(i => `${i.nome} (${i.qty})`).join("%0A");
  const total = carrinho.reduce((s, i) => s + i.preco * i.qty, 0);
  const msg = `Olá! Quero finalizar uma compra:%0A${itens}%0ATotal: ${formatPreco(total)}`;
  window.location.href = `https://wa.me/5511999999999?text=${msg}`;
});

// Filtros
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    filtroAtual = btn.dataset.filter;
    renderProdutos();
  });
});

// Busca
searchBtn.addEventListener("click", () => {
  searchOverlay.style.display = "flex";
  searchInput.focus();
});

closeSearch.addEventListener("click", () => {
  searchOverlay.style.display = "none";
  searchInput.value = "";
  searchResults.innerHTML = "";
});

searchOverlay.addEventListener("click", (e) => {
  if (e.target === searchOverlay) {
    searchOverlay.style.display = "none";
    searchInput.value = "";
    searchResults.innerHTML = "";
  }
});

searchInput.addEventListener("input", () => {
  const termo = searchInput.value.toLowerCase();
  searchResults.innerHTML = "";

  if (!termo) return;

  const resultados = produtos.filter(p =>
    p.nome.toLowerCase().includes(termo) ||
    p.categoria.toLowerCase().includes(termo)
  );

  resultados.forEach(p => {
    const item = document.createElement("div");
    item.className = "product-card";
    item.style.padding = "1rem";
    item.innerHTML = `
      <div style="display:flex; gap:1rem; align-items:center;">
        <img src="${p.imagem}" alt="${p.nome}" style="width:60px;height:60px;object-fit:cover;border-radius:8px;background:#eee;" onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2260%22 height=%2260%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%23ddd%22/></svg>'">
        <div>
          <div style="font-weight:700">${p.nome}</div>
          <div style="font-size:0.85rem;color:#666">${formatPreco(p.preco)}</div>
        </div>
      </div>
    `;
    item.style.cursor = "pointer";
    item.addEventListener("click", () => {
      searchOverlay.style.display = "none";
      searchInput.value = "";
      searchResults.innerHTML = "";
      adicionarAoCarrinho(p.id);
    });
    searchResults.appendChild(item);
  });
});

// Menu mobile
menuToggle.addEventListener("click", () => {
  const vis = navLinks.style.display === "flex";
  navLinks.style.display = vis ? "none" : "flex";
  navLinks.style.flexDirection = "column";
  navLinks.style.position = "absolute";
  navLinks.style.top = "72px";
  navLinks.style.left = "0";
  navLinks.style.right = "0";
  navLinks.style.background = "#fff";
  navLinks.style.padding = "1rem";
  navLinks.style.borderTop = "1px solid #eee";
  navLinks.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
});

// Formulário contato
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = contactForm.elements[0].value;
    const email = contactForm.elements[1].value;
    const mensagem = contactForm.elements[2].value;
    const msg = `Olá, sou ${nome} (${email}). ${mensagem}`;
    window.location.href = `https://wa.me/5511999999999?text=${encodeURIComponent(msg)}`;
    mostrarToast("Mensagem preparada para WhatsApp!");
    contactForm.reset();
  });
}

// Toast
function mostrarToast(msg) {
  toastMsg.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Navbar scroll
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,0.08)";
  } else {
    navbar.style.boxShadow = "none";
  }
});

// Inicializar
renderProdutos();
atualizarCarrinho();