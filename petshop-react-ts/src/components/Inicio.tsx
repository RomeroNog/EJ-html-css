export default function Inicio() {
  return (
    <section id="inicio" className="conteudo">
      <div className="inicio">
        <h1 className="font_title">
          PetShop PetVida: Cuidando do seu melhor amigo com amor e dedicação
        </h1>
        <div className="div_inicio">
          <p id="texto_inicio">
            Na PetShop PetVida, acreditamos que pets fazem parte da família e merecem todo carinho,
            cuidado e atenção. Nosso compromisso é oferecer produtos de qualidade, serviços
            especializados e um atendimento acolhedor para garantir saúde, bem-estar e
            felicidade ao seu melhor amigo. Aqui, cada detalhe é pensado com amor e dedicação para
            proporcionar a melhor experiência para você e seu pet.
          </p>
          <div className="div_inicio_img">
            <img id="inicio-cachorro" src="/img/inicio_cachorro.jpg" alt="Cachorro no PetShop" />
          </div>
        </div>
      </div>
    </section>
  );
}