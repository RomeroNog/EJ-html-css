export default function Feedback() {
  return (
    <section id="feedback">
      <div className="feedback">
        <h1 className="font_title">Deixe seu Feedback!</h1>
        <p id="fbk_text">
          Sua opinião faz toda a diferença para nós! Se você e seu pet tiveram uma boa
          experiência em nosso petshop, deixe sua avaliação no site. Além de ajudar nossa
          equipe a melhorar cada vez mais, seu comentário também auxilia outros tutores a
          escolherem um lugar de confiança para seus melhores amigos.
        </p>
        <form>
          <textarea placeholder="Digite sua avaliação"></textarea>
          <button className="botao-feedback" type="submit">
            Enviar avaliação
          </button>
        </form>
      </div>
    </section>
  );
}