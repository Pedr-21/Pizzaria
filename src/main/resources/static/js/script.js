// ============================================
// PIZZARIA VITÓRIA — script.js
// ============================================

// ===== ANIMAÇÃO DE ENTRADA AO ROLAR (scroll reveal) =====
document.body.classList.add('anim-ativa');

const prefereMenosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const elementosReveal = document.querySelectorAll('.reveal');

if (prefereMenosMovimento) {
    elementosReveal.forEach(el => el.classList.add('em-vista'));
} else {
    const observer = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('em-vista');
                observer.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    elementosReveal.forEach(el => observer.observe(el));
}

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== ATIVAR LINK DA NAVBAR AO CLICAR =====
const linksNav = document.querySelectorAll('.nav-links a');
linksNav.forEach(link => {
    link.addEventListener('click', function () {
        linksNav.forEach(l => l.classList.remove('ativo'));
        this.classList.add('ativo');
    });
});

// ===== ROLAGEM SUAVE =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===== SLIDESHOW DE PROMOÇÕES =====
let slideAtual = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function irParaSlide(n) {
    if (slides.length === 0 || dots.length === 0) return;
    slides[slideAtual].classList.remove('ativo');
    dots[slideAtual].classList.remove('ativo');
    slideAtual = n;
    slides[slideAtual].classList.add('ativo');
    dots[slideAtual].classList.add('ativo');
}

function mudarSlide(delta) {
    if (slides.length === 0) return;
    irParaSlide((slideAtual + delta + slides.length) % slides.length);
}

if (slides.length > 0 && dots.length > 0) {
    setInterval(() => mudarSlide(1), 5000);
}

// ===== FILTRO DE CATEGORIAS (cardapio.html) =====
function filtrarCategoria(categoria, btn) {
    document.querySelectorAll('.filtro-btn').forEach(b => b.classList.remove('ativo'));
    btn.classList.add('ativo');

    document.querySelectorAll('#gradeCardapio .card-pizza').forEach(card => {
        const categorias = card.getAttribute('data-categoria') || '';
        if (categoria === 'todas' || categorias.includes(categoria)) {
            card.classList.remove('oculto');
        } else {
            card.classList.add('oculto');
        }
    });
}

// ===== CARRINHO (SALVO NO LOCALSTORAGE) =====
const CHAVE_CARRINHO = 'pizzaria_vitoria_carrinho';

let carrinho = [];
try {
    carrinho = JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
} catch (e) {
    carrinho = [];
}

function salvarCarrinho() {
    localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function toggleCarrinho() {
    document.getElementById('carrinhoLateral').classList.toggle('aberto');
    document.getElementById('carrinhoOverlay').classList.toggle('ativo');
}

function adicionarAoCarrinho(nome, preco, btn) {
    const existente = carrinho.find(item => item.nome === nome);
    if (existente) existente.quantidade++;
    else carrinho.push({ nome, preco, quantidade: 1 });
    salvarCarrinho();
    atualizarCarrinho();
    mostrarToast(`${nome} adicionado ao carrinho!`);

    if (btn) {
        const textoOriginal = btn.textContent;
        btn.textContent = '✓ Adicionado!';
        setTimeout(() => { btn.textContent = textoOriginal; }, 1400);
    }
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    salvarCarrinho();
    atualizarCarrinho();
}

function alterarQtd(index, delta) {
    if (!carrinho[index]) return;
    carrinho[index].quantidade += delta;
    if (carrinho[index].quantidade <= 0) removerDoCarrinho(index);
    else {
        salvarCarrinho();
        atualizarCarrinho();
    }
}

function atualizarCarrinho() {
    const itensDiv = document.getElementById('carrinhoItens');
    const totalSpan = document.getElementById('carrinhoTotal');
    const count = document.querySelector('.carrinho-count');
    if (!itensDiv || !totalSpan || !count) return;

    const total = carrinho.reduce((sum, item) => sum + item.preco * item.quantidade, 0);
    count.textContent = carrinho.reduce((sum, item) => sum + item.quantidade, 0);

    if (carrinho.length === 0) {
        itensDiv.innerHTML = '<p class="carrinho-vazio">Seu carrinho está vazio 🍕</p>';
        totalSpan.textContent = 'R$ 0,00';
        return;
    }

    itensDiv.innerHTML = carrinho.map((item, index) => `
        <div class="carrinho-item">
            <div class="item-info">
                <span class="item-nome">${item.nome}</span>
                <span class="item-preco">R$ ${(item.preco * item.quantidade).toFixed(2).replace('.', ',')}</span>
            </div>
            <div class="item-controles">
                <button type="button" onclick="alterarQtd(${index}, -1)">−</button>
                <span>${item.quantidade}</span>
                <button type="button" onclick="alterarQtd(${index}, 1)">+</button>
                <button type="button" class="btn-remover" onclick="removerDoCarrinho(${index})" aria-label="Remover item">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
                        <path d="M10 11v6"></path>
                        <path d="M14 11v6"></path>
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
    totalSpan.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
}

// ===== ATUALIZAR PREÇO DO CARD (TAMANHO + BORDA) =====
function atualizarPrecoCard(elemento) {
    const card = elemento.closest('.card-pizza');
    const selectTamanho = card.querySelector('.select-tamanho');
    const selectBorda = card.querySelector('.select-borda');
    const precoSpan = card.querySelector('.preco-pizza');

    const precoBase = parseFloat(selectTamanho.selectedOptions[0].dataset.preco);
    const extraBorda = parseFloat(selectBorda.selectedOptions[0].dataset.extra);
    const total = precoBase + extraBorda;

    precoSpan.textContent = 'R$ ' + total.toFixed(2).replace('.', ',');
}

function adicionarPizzaPersonalizada(nomeBase, btn) {
    const card = btn.closest('.card-pizza');
    const selectTamanho = card.querySelector('.select-tamanho');
    const selectBorda = card.querySelector('.select-borda');

    const tamanho = selectTamanho.value;
    const borda = selectBorda.value;
    const precoBase = parseFloat(selectTamanho.selectedOptions[0].dataset.preco);
    const extraBorda = parseFloat(selectBorda.selectedOptions[0].dataset.extra);

    const precoFinal = precoBase + extraBorda;
    const nomeCompleto = borda === 'Sem borda'
        ? `${nomeBase} (${tamanho})`
        : `${nomeBase} (${tamanho} + Borda ${borda})`;

    adicionarAoCarrinho(nomeCompleto, precoFinal, btn);
}

// ===== FINALIZAR PEDIDO COM ENDEREÇO, PAGAMENTO E OBS =====
function finalizarPedido() {
    if (carrinho.length === 0) return;

    const endereco = (document.getElementById('pedidoEndereco')?.value || '').trim();
    const pagamento = document.getElementById('pedidoPagamento')?.value || 'Pix';
    const obs = (document.getElementById('pedidoObs')?.value || '').trim();

    let msg = 'Olá! Quero fazer um pedido:\n\n';
    carrinho.forEach(item => {
        const subtotal = (item.preco * item.quantidade).toFixed(2).replace('.', ',');
        msg += `🍕 ${item.quantidade}x ${item.nome} - R$ ${subtotal}\n`;
    });

    const total = carrinho.reduce((sum, i) => sum + i.preco * i.quantidade, 0);
    msg += `\n*Total: R$ ${total.toFixed(2).replace('.', ',')}*`;
    if (endereco) msg += `\n📍 Endereço: ${endereco}`;
    msg += `\n💳 Pagamento: ${pagamento}`;
    if (obs) msg += `\n📝 Obs: ${obs}`;

    window.open(`https://wa.me/559885792753?text=${encodeURIComponent(msg)}`, '_blank');
}

// ===== TOAST DE CONFIRMAÇÃO =====
let timerToast;
function mostrarToast(mensagem) {
    const toast = document.getElementById('toastCarrinho');
    if (!toast) return;
    toast.textContent = mensagem;
    toast.classList.add('visivel');
    clearTimeout(timerToast);
    timerToast = setTimeout(() => {
        toast.classList.remove('visivel');
    }, 2400);
}

// ===== STATUS ABERTO / FECHADO =====
function atualizarStatusFuncionamento() {
    const badge = document.getElementById('statusFuncionamento');
    if (!badge) return;

    const agora = new Date();
    const dia = agora.getDay(); // 0 = Dom, 6 = Sáb
    const hora = agora.getHours() + agora.getMinutes() / 60;

    const fimDeSemana = (dia === 0 || dia === 6);
    const aberto = fimDeSemana
        ? (hora >= 15 && hora < 23)
        : (hora >= 17 && hora < 22);

    badge.textContent = aberto ? '● Aberto agora' : '● Fechado no momento';
    badge.classList.toggle('aberto', aberto);
    badge.classList.toggle('fechado', !aberto);
}

// Inicialização ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    atualizarCarrinho();
    atualizarStatusFuncionamento();
});