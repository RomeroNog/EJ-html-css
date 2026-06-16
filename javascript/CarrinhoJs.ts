interface Produto {
    id: number;
    nome: string;
    preco: number;
    estoque: number;
}
interface ItemCarrinho extends Produto {
    quantidade: number;
}



function abrirCarrinho() {
    document.getElementById('overlay')?.classList.toggle('visivel');
    document.getElementById('carrinho-drawer')?.classList.toggle('aberto');
}
function fecharCarrinho() {
    document.getElementById('overlay')?.classList.remove('visivel');
    document.getElementById('carrinho-drawer')?.classList.remove('aberto');
}
function finalizarCompra(){
    carrinho = [];
    renderizarCarrinho();
    fecharCarrinho();
    mostrarToast('Pedido realizado com sucesso!');
}

function mostrarToast(mensagem: string): void{
    const toast = document.getElementById('toast');
    if(!toast) return;
    toast.textContent = mensagem;
    toast.classList.add('mostrar');
    setTimeout(() => toast.classList.remove('mostrar'), 1500);
}

function calcularTotal(): number{
    return carrinho.reduce((soma, item) => soma + (item.preco * item.quantidade), 0);
}

function calcularTotalItens(): number{
    return carrinho.reduce((soma, item) => soma + item.quantidade, 0);
}
function formatarMoeda(valor:number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderizarCarrinho(){
    const lista = document.getElementById('lista-itens') as HTMLUListElement;
    const totalEl = document.getElementById('total-compra') as HTMLElement;
    const botaoFinalizar = document.getElementById('botao-finalizar-compra') as HTMLButtonElement;
    const span = document.querySelector('.qtd-span') as HTMLElement;

    span.textContent = calcularTotalItens().toString();

    if(carrinho.length === 0){
        lista.innerHTML = `
        <li class="carrinho-vazio">
            Seu Carrinho está vazio.
        </li>
        `;
        totalEl.textContent = 'R$ 0,00';
        botaoFinalizar.disabled = true;
        return;
    }

    botaoFinalizar.disabled = false;

    lista.innerHTML = carrinho.map(item => `
        <li class="item-carrinho">
          <div class="item-info">
            <div class="item-nome">${item.nome}</div>
            <div class="item-calculo">
              ${formatarMoeda(item.preco)} × ${item.quantidade} =
              <strong>${formatarMoeda(item.preco * item.quantidade)}</strong>
            </div>
          </div>
          <div class="controles-qtd">
            <button class="botao-qtd" onclick="decrementar(${item.id})">−</button>
            <span class="numero-qtd">${item.quantidade}</span>
            <button class="botao-qtd" onclick="incrementar(${item.id})">+</button>
          </div>
        </li>
      `).join('');

      totalEl.textContent = formatarMoeda(calcularTotal());
}

const LIMITE_POR_ITEM = 3;
const catalogo: Produto[] = [
    { id: 1, nome: "Ração Pedigree",      preco: 65.00,  estoque: LIMITE_POR_ITEM  },
    { id: 2, nome: "Tapete Higiênico",    preco: 40.00,  estoque: LIMITE_POR_ITEM  },
    { id: 3, nome: "Remédio para Pulgas", preco: 100.00,  estoque: LIMITE_POR_ITEM },
    { id: 4, nome: "Brinquedo de Corda",  preco: 30.00,  estoque: LIMITE_POR_ITEM  },
    { id: 5, nome: "Torre para Gatos",    preco: 350.00,  estoque: LIMITE_POR_ITEM },
];

let carrinho: ItemCarrinho[] = [];

function adicionarAoCarrinho(id: number): void{
    const produto = catalogo.find(p => p.id === id);
    if (!produto) return;
    const itemExiste = carrinho.find(i => i.id === id);
    if(produto.estoque <= 0){
        mostrarToast(`${produto.nome} está esgotado!`);
        return;
    }
    if(itemExiste && itemExiste.quantidade >= LIMITE_POR_ITEM){
        mostrarToast(`${produto.nome} atingiu o limite ${LIMITE_POR_ITEM} itens de estoque!`);
        return;
    }
    if(itemExiste){
        itemExiste.quantidade++;
    } else{
        carrinho.push({...produto, quantidade: 1})
    }
    produto.estoque--;
    mostrarToast(`${produto.nome} adicionado!`);
    renderizarCarrinho();
}

function incrementar(id: number): void{
    const item = carrinho.find(i => i.id === id);
    if (!item) return;
    const produto = catalogo.find(p => p.id === id);
    if (!produto) return;
    if(produto.estoque <= 0){
        mostrarToast(`${produto.nome} está esgotado!`);
        return;
    }
    if(item.quantidade >= LIMITE_POR_ITEM){
        mostrarToast(`${produto.nome} atingiu o limite ${LIMITE_POR_ITEM} itens de estoque!`);
        return;
    }
    if(item) item.quantidade++;
    produto.estoque--;
    renderizarCarrinho();
}

function decrementar(id: number): void{
    const indice = carrinho.findIndex(i => i.id === id);
    if(indice === -1) return;

    const produto = catalogo.find(p => p.id === id);
    if (!produto) return;
    produto.estoque++;
    carrinho[indice].quantidade--;

    if(carrinho[indice].quantidade <=0){
        carrinho.splice(indice, 1);
    }

    renderizarCarrinho()
}

renderizarCarrinho();