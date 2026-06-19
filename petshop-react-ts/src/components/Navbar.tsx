import { useCarrinho } from "../context/CarrinhoContext";

export default function Navbar() {
  const { calcularTotalItens, setCarrinhoAberto } = useCarrinho();

  return (
    <nav className="navbar">
      <div className="div-da-nav">
        <div className="logo">
          <img id="Logo" src="/img/logo_petshop.avif" alt="logo" />
        </div>
        <ul className="menu">
          <li><a href="#inicio">INÍCIO</a></li>
          <li><a href="#sobre-nos">SOBRE NÓS</a></li>
          <li><a href="#servicos">SERVIÇOS</a></li>
          <li><a href="#depoimentos">DEPOIMENTOS</a></li>
          <li><a href="#feedback">AVALIE-NOS</a></li>
          <li><a href="#produtos">PRODUTOS</a></li>
          <li><a href="#contato">CONTATOS</a></li>
          <div className="carrinho-nav">
            <li>
              <button id="botao-abrir-carrinho" onClick={() => setCarrinhoAberto(true)}>
                <img className="img-carrinho" src="/img/carrinho.png.png" alt="carrinho" />
                <span className="qtd-span">{calcularTotalItens()}</span>
              </button>
            </li>
          </div>
        </ul>
      </div>
    </nav>
  );
}