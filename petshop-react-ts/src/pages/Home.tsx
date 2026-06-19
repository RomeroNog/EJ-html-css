import Navbar from "../components/Navbar";
import Inicio from "../components/Inicio";
import SobreNos from "../components/SobreNos";
import Servicos from "../components/Servicos";
import Depoimentos from "../components/Depoimentos";
import Feedback from "../components/Feedback";
import Produtos from "../components/Produtos";
import Footer from "../components/Footer";
import Carrinho from "../components/Carrinho";
import Toast from "../components/Toast";

export default function Home() {
  return (
    <>
      <Navbar />
      <Inicio />
      <SobreNos />
      <Servicos />
      <Depoimentos />
      <Feedback />
      <Produtos />
      <Footer />
      <Carrinho />
      <Toast />
    </>
  );
}