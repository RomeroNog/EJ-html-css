import React, { createContext, useContext, useState } from "react";
interface Produto 
{
    id: number;
    nome: string;
    preco: number;
    estoque: number;
}

interface ItemCarrinho extends Produto
{
    quantidade: number;
}

interface CarrinhoContextType
{
    carrinho: ItemCarrinho[];
    catalogo: Produto[];
    toast: {visivel: boolean; mensagem: string};
    carrinhoAberto: boolean;

    setCarrinhoAberto: (aberto: boolean) => void;
    adicionarAoCarrinho: (id: number) => void;
    incrementar: (id:number) => void;
    decrementar: (id:number) => void;
    finalizarCompra: () =>void;
    calcularTotal: () => number;
    calcularTotalItens: () => number;
    formatarMoeda: (valor:number) => string;
}

const CarrinhoContext = createContext<CarrinhoContextType | null>(null);
const LIMITE_ITEM = 3;

const catalogoInicial: Produto[] = [
  { id: 1, nome: "Ração Pedigree",      preco: 65.00,  estoque: LIMITE_ITEM },
  { id: 2, nome: "Tapete Higiênico",    preco: 40.00,  estoque: LIMITE_ITEM },
  { id: 3, nome: "Remédio para Pulgas", preco: 100.00, estoque: LIMITE_ITEM },
  { id: 4, nome: "Brinquedo de Corda",  preco: 30.00,  estoque: LIMITE_ITEM },
  { id: 5, nome: "Torre para Gatos",    preco: 350.00, estoque: LIMITE_ITEM },
];

export function CarrinhoProvider({children}: {children: React.ReactNode})
{
    const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
    const [catalogo, setCatalogo] = useState<Produto[]>(catalogoInicial);
    const [toast, setToast] = useState({ visivel: false, mensagem: "" });
    const [carrinhoAberto, setCarrinhoAberto] = useState(false);

    const mostrarToast = (mensagem: string) => 
    {
        setToast({ visivel: true, mensagem });
        setTimeout(() => setToast({ visivel: false, mensagem: "" }), 1500);
    };

    const calcularTotal = () => carrinho.reduce((soma, item) => soma + item.preco * item.quantidade, 0);

    const calcularTotalItens = () => carrinho.reduce((soma, item) => soma + item.quantidade, 0);

    const formatarMoeda = (valor: number) => valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    const adicionarAoCarrinho = (id: number) => 
    {
        const produto = catalogo.find((p) => p.id === id);
        if(!produto) return;
        const itemExiste = carrinho.find((i) => i.id === id);

        if(produto.estoque <= 0) 
        {
            mostrarToast(`${produto.nome} está esgotado!`);
            return;
        }

        if(itemExiste && itemExiste.quantidade >= LIMITE_ITEM) 
        {
            mostrarToast(`${produto.nome} atingiu o limite de ${LIMITE_ITEM} itens!`);
            return;
        }    

        setCarrinho((prev) =>
        itemExiste
            ? prev.map((i) => i.id === id ? { ...i, quantidade: i.quantidade + 1 } : i)
            : [...prev, { ...produto, quantidade: 1 }]
        );
        setCatalogo((prev) =>
        prev.map((p) => p.id === id ? { ...p, estoque: p.estoque - 1 } : p)
        );
        mostrarToast(`${produto.nome} adicionado!`);
    };

    const incrementar = (id: number) => 
    {
        const item = carrinho.find((i) => i.id === id);
        const produto = catalogo.find((p) => p.id === id);

        if(!item || !produto) return;
        if(produto.estoque <= 0) { mostrarToast(`${produto.nome} está esgotado!`); return; }
        if(item.quantidade >= LIMITE_ITEM) { mostrarToast(`Limite atingido!`); return; }

        setCarrinho((prev) =>
        prev.map((i) => i.id === id ? { ...i, quantidade: i.quantidade + 1 } : i)
        );
        setCatalogo((prev) =>
        prev.map((p) => p.id === id ? { ...p, estoque: p.estoque - 1 } : p)
        );
    };

    const decrementar = (id: number) => 
    {
        const item = carrinho.find((i) => i.id === id);
        if (!item) return;

        setCatalogo((prev) =>
        prev.map((p) => p.id === id ? { ...p, estoque: p.estoque + 1 } : p)
        );
        setCarrinho((prev) =>
        item.quantidade <= 1
            ? prev.filter((i) => i.id !== id)
            : prev.map((i) => i.id === id ? { ...i, quantidade: i.quantidade - 1 } : i)
        );
    };

    const finalizarCompra = () => 
    {
        setCarrinho([]);
        setCatalogo(catalogoInicial);
        setCarrinhoAberto(false);
        mostrarToast("Pedido realizado com sucesso!");
    };

    return (
        <CarrinhoContext.Provider value={{
        carrinho, catalogo, toast, carrinhoAberto, setCarrinhoAberto,
        adicionarAoCarrinho, incrementar, decrementar, finalizarCompra,
        calcularTotal, calcularTotalItens, formatarMoeda,
        }}>
        {children}
        </CarrinhoContext.Provider>
    );
}

export const useCarrinho = (): CarrinhoContextType => 
{
    const ctx = useContext(CarrinhoContext);
    if (!ctx) throw new Error("useCarrinho deve ser usado dentro do CarrinhoProvider");
    return ctx;
};