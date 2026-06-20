export default function SobreNos() {
 return (
    <section id="sobre-nos">
        <div className="sobre-nos">
            <h1 className="font_title">
                Sobre Nós
            </h1>
            <p id="texto_sobrenos">
                A PetShop PetVida nasceu para oferecer praticidade e cuidado de qualidade aos
                tutores e seus pets. Entre nossos principais serviços estão o banho e tosa,
                realizado com todo carinho e atenção ao conforto do animal; as consultas veterinárias,
                focadas na saúde e prevenção; e a vacinação, essencial para manter seu melhor amigo
                protegido e saudável. Além disso, valorizamos a confiança de nossos clientes,
                refletida nas avaliações e depoimentos positivos de quem já conhece e aprova nossos
                serviços.
            </p>
            <div className="imgs_sobrenos">
                <img className="BanhoETosa" id="sobrenos1" src="img/sobrenos_1.jfif" alt="Banho e Tosa"/>
                <img className="Consulta" id="sobrenos2" src="img/sobrenos_2.jpg" alt="Consulta Veterinária"/>
            </div>
        </div>
    </section>
    );
}