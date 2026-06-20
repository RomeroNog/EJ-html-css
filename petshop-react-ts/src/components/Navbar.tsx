import { useCarrinho } from "../context/CarrinhoContext";

export default function Navbar() {
  const {setCarrinhoAberto, calcularTotalItens} = useCarrinho();
  return (
    <nav className="navbar">
      <div className="div-da-nav">
        <div className="logo">
          <img id="Logo" src="/img/logo_petshop.avif" alt="Logo" height="150" width="190"/>
        </div>
        <div>
          <ul className="menu">
            <li><a href="#inicio">INÍCIO</a></li>
            <li><a href="#sobre-nos">SOBRE NÓS</a></li>
            <li><a href="#servicos">SERVIÇOS</a></li>
            <li><a href="#depoimentos">DEPOIMENTOS</a></li>
            <li><a href="#feedback">AVALIE-NOS</a></li>
            <li><a href="#produtos">PRODUTOS</a></li>
            <li><a href="#contato">CONTATOS</a></li>
            <li className="carrinho-nav">
              <button onClick={() => setCarrinhoAberto(true)}>
                <img className="img-carrinho" src="/img/carrinho.png.png" alt="Carrinho"/> <span className="qtd-span"> {calcularTotalItens()} </span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}