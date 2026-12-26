# 🍕 Pizzaria Vitória

Plataforma web responsiva **Pizzaria Vitória**, desenvolvida com foco em experiência do usuário, e pedidos integrados diretamente ao WhatsApp.

## ✨ Funcionalidades

- **Página Inicial (`index.html`)**
  - Navbar fixa com indicador de itens no carrinho
  - Banner de promoções em slideshow automático e manual
  - Seção institucional (*Sobre nós*) e destaques do cardápio
  - Status dinâmico de funcionamento (**Aberto agora / Fechado no momento**) baseado no dia e horário
- **Cardápio Completo (`cardapio.html`)**
  - Filtros dinâmicos por categoria: *Mais Pedidas*, *Tradicionais*, *Especiais*, *Doces* e *Bebidas*
  - Personalização de pizzas com escolha de **tamanho** (*Média / Grande*) e **borda recheada**, com recálculo automático do preço
- **Carrinho Persistente**
  - Salvo no `localStorage`, mantendo o pedido mesmo ao navegar entre páginas ou recarregar o navegador
  - Controle de quantidade, remoção de itens e *toast* de confirmação ao adicionar produtos
- **Checkout via WhatsApp**
  - Campos de endereço, forma de pagamento (*Pix, Cartão ou Dinheiro*) e observações
  - Geração automática da mensagem formatada com itens, tamanhos, bordas e valor total

## 🛠️ Tecnologias

- **HTML5**
- **CSS3** (Flexbox, Grid e layout responsivo)
- **JavaScript** (ES6+, manipulação de DOM e `localStorage`)

## 📁 Estrutura do Projeto

```text
.
├── .gitattributes
├── .gitignore
├── README.md
└── src/
    └── main/
        └── resources/
            └── static/
                ├── index.html
                ├── cardapio.html
                ├── css/
                │   └── style.css
                ├── js/
                │   └── script.js
                └── imagens/