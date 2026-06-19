import { useCarrinho } from "../context/CarrinhoContext";

export default function Toast() {
  const { toast } = useCarrinho();
  return (
    <div id="toast" className={toast.visivel ? "mostrar" : ""}>
      {toast.mensagem}
    </div>
  );
}