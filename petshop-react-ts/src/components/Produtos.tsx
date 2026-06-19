import { useCarrinho } from "../context/CarrinhoContext";

const imagens: Record<number, string> = {
  1: "/img/racao.png",
  2: "/img/tapete_higienico.png",
  3: "/img/remedio_pulgas.png",
  4: "/img/brinquedo_de_corda.webp",
  5: "/img/torre-para-gatos.webp",
};

export default function Produtos() {
  const { catalogo, adicionarAoCarrinho, formatarMoeda } = useCarrinho();

  return (
    <section id="produtos">
      <div className="loja">
        <h1 className="font_title">Nossos Produtos</h1>
        {catalogo.map((produto) => (
          <div key={produto.id} className="card_loja">
            <img src={imagens[produto.id]} alt={produto.nome} />
            <h3>{produto.nome}</h3>
            <p>{formatarMoeda(produto.preco)}</p>
            <button onClick={() => adicionarAoCarrinho(produto.id)}>
              Adicionar ao carrinho
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}