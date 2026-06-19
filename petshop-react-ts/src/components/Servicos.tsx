export default function Servicos() {
  return (
    <section id="servicos">
      <div className="servicos">
        <h1 className="font_title">Nossos Serviços</h1>
        <div className="conteiner_card">
          <div className="card" id="ca1">
            <h3>Banho e Tosa</h3>
            <img id="img-banho-tosa" src="/img/banhoTosa.jfif" alt="Banho e Tosa" />
            <p className="clique-aqui">Clique Aqui e Saiba mais</p>
          </div>
          <div className="card" id="ca2">
            <h3>Consulta Veterinária</h3>
            <img id="img-consulta-veterinaria" src="/img/consulta_veterinaria.jfif" alt="Consulta Veterinária" />
            <p className="clique-aqui">Clique Aqui e Saiba mais</p>
          </div>
          <div className="card" id="ca3">
            <h3>Vacinação</h3>
            <img id="img-vacinacao" src="/img/vacinacao.jfif" alt="Vacinação" />
            <p className="clique-aqui">Clique Aqui e Saiba mais</p>
          </div>
        </div>
      </div>
    </section>
  );
}