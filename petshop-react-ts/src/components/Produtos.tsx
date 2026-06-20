import { useCarrinho } from "../context/CarrinhoContext";

export default function Produtos() {
    const { adicionarAoCarrinho } = useCarrinho();
  return (
    <section id="produtos">
      <div className="loja">
        <h1 className="font_title">
          Nossos Produtos
        </h1>
            <div className="card_loja">
                <img src="/img/racao.png" alt="Ração"/>
                <h3>Ração Pedigree</h3>
                <p>R$ 65,00</p>
                <button onClick={() => adicionarAoCarrinho(1)}> Adicionar ao carrinho </button>
            </div>
            <div className="card_loja">
                <img src="/img/tapete_higienico.png" alt="Tapete"/>
                <h3>Tapete Higiênico</h3>
                <p>R$ 40,00</p>
                <button onClick={() => adicionarAoCarrinho(2)}> Adicionar ao carrinho </button>
            </div>
            <div className="card_loja">
                <img src="./img/remedio_pulgas.png" alt="Remédio"/>
                <h3>Remédio para Pulgas</h3>
                <p>R$ 100,00</p>
                <button onClick={() => adicionarAoCarrinho(3)}> Adicionar ao carrinho </button>
            </div>
            <div className="card_loja">
                <img src="/img/brinquedo_de_corda.webp" alt="Brinquedo"/>
                <h3>Brinquedo de Corda</h3>
                <p>R$ 30,00</p>
                <button onClick={() => adicionarAoCarrinho(4)}> Adicionar ao carrinho</button>
            </div>
            <div className="card_loja">
                <img src="/img/torre-para-gatos.webp" alt="Torre"/>
                <h3>Torre para Gatos</h3>
                <p>R$ 350,00</p>
                <button onClick={() => adicionarAoCarrinho(5)}> Adicionar ao carrinho </button>
            </div>
      </div>
    </section>
);
}