import { useCarrinho } from "../context/CarrinhoContext";

export default function Carrinho() {
  const {
    carrinho, carrinhoAberto, setCarrinhoAberto,
    incrementar, decrementar, finalizarCompra,
    calcularTotal, formatarMoeda,
  } = useCarrinho();

  return (
    <>
      <div
        id="overlay"
        className={carrinhoAberto ? "visivel" : ""}
        onClick={() => setCarrinhoAberto(false)}
      />
      <div id="carrinho-drawer" className={carrinhoAberto ? "aberto" : ""}>
        <div className="carrinho-cabecalho">
          <h2>Meu Carrinho</h2>
          <button id="botao-fechar-carrinho" onClick={() => setCarrinhoAberto(false)}>✕</button>
        </div>
        <div className="carrinho-corpo">
          <ul id="lista-itens">
            {carrinho.length === 0 ? (
              <li className="carrinho-vazio">Seu Carrinho está vazio.</li>
            ) : (
              carrinho.map((item) => (
                <li key={item.id} className="item-carrinho">
                  <div className="item-info">
                    <div className="item-nome">{item.nome}</div>
                    <div className="item-calculo">
                      {formatarMoeda(item.preco)} × {item.quantidade} ={" "}
                      <strong>{formatarMoeda(item.preco * item.quantidade)}</strong>
                    </div>
                  </div>
                  <div className="controles-qtd">
                    <button className="botao-qtd" onClick={() => decrementar(item.id)}>−</button>
                    <span className="numero-qtd">{item.quantidade}</span>
                    <button className="botao-qtd" onClick={() => incrementar(item.id)}>+</button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
        <div className="carrinho-footer">
          <div className="carrinho-total">
            <span>TOTAL:</span>
            <span id="total-compra">{formatarMoeda(calcularTotal())}</span>
          </div>
          <button
            id="botao-finalizar-compra"
            onClick={finalizarCompra}
            disabled={carrinho.length === 0}
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </>
  );
}