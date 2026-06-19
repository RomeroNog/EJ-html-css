export default function Depoimentos() {
  return (
    <section id="depoimentos">
      <div className="depoimentos">
        <h1 className="font_title">Avaliações dos nossos clientes</h1>
        <div className="cliente-card">
          <div className="cliente" id="c1">
            <img id="img-joao" src="/img/joao-foto-depoimento.png" alt="João" />
            <p className="depoimento" style={{ textAlign: "justify" }}>
              "Atendimento veterinário nota 10! Salvou o meu gatinho em uma emergência recente.
              A equipe foi extremamente cuidadosa, fez todos os exames necessários e explicou
              cada etapa do tratamento de forma muito clara. É nítido o amor e respeito que
              eles têm pelos animais."
            </p>
            <h4>-João Felipe</h4>
          </div>
          <div className="cliente" id="c2">
            <img id="img-nathalia" src="/img/nathalia-foto-depoimento.webp" alt="Nathalia" />
            <p className="depoimento" style={{ textAlign: "justify" }}>
              "O serviço de banho e tosa é espetacular! O meu Snoopy sempre volta super cheiroso,
              com a pelagem macia e o corte impecável. O que eu mais amo é o cuidado e a paciência
              que a equipe tem com ele, já que ele é um pouco medroso. Saio de lá tranquila."
            </p>
            <h4>-Nathalia Alonso</h4>
          </div>
          <div className="cliente" id="c3">
            <img id="img-marcos" src="/img/marcos-foto-depoimento.webp" alt="Marcos" />
            <p className="depoimento" style={{ textAlign: "justify" }}>
              "O espaço físico é maravilhoso, super amplo, climatizado e extremamente limpo.
              Não tem aquele cheiro forte característico de alguns petshops. Adoro que a área
              do banho e tosa tem vidros grandes, permitindo que a gente acompanhe todo o
              processo do lado de fora."
            </p>
            <h4>-Marcos dos Santos</h4>
          </div>
          <div className="cliente" id="c4">
            <img id="img-julia" src="/img/julia-foto-depoimento.webp" alt="Júlia" />
            <p className="depoimento" style={{ textAlign: "justify" }}>
              "Levei o meu filhote para atualizar o protocolo de vacinas e fiquei encantada.
              O veterinário foi super paciente, usou técnicas para distrair o meu cão e ele
              nem sentiu a picada! Além disso, a carteirinha digital deles ajuda muito a não
              esquecer as próximas doses."
            </p>
            <h4>-Júlia Medeiros</h4>
          </div>
        </div>
      </div>
    </section>
  );
}