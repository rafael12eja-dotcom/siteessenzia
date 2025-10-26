import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function CelebrarComEstilo() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF5EC]">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <Link to="/blog" className="text-[#D4AF37] hover:text-[#C19B2F] font-light">
              ← Voltar para Blog
            </Link>
          </div>

          <article>
            <div className="mb-12">
              <img 
                src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-dicas-estilo.jpg"
                alt="Dicas Essenzia: como celebrar com estilo"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>

            <div className="mb-8">
              <p className="text-[#D4AF37] text-sm font-light mb-4">1 de outubro, 2024</p>
              <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Dicas Essenzia: como celebrar com estilo
              </h1>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-600 font-light leading-relaxed">
              <p className="text-xl">
                Depois de 25 anos criando celebrações inesquecíveis, reunimos nossos melhores insights sobre como transformar qualquer evento em uma experiência verdadeiramente especial.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">1. Comece pelo conceito</h2>
              <p>
                Antes de qualquer decisão prática, defina o conceito do seu evento. Qual sensação você quer que seus convidados levem para casa? Elegância intimista? Alegria contagiante? Sofisticação descontraída? O conceito guia todas as escolhas posteriores.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">2. Invista na experiência, não no excesso</h2>
              <p>
                Estilo não é sobre quantidade, é sobre qualidade e intenção. Um arranjo floral impactante vale mais que dez pequenos. Uma refeição memorável supera um buffet enorme. Foque em criar momentos marcantes ao invés de impressionar pelo volume.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">3. A música define o clima</h2>
              <p>
                Nunca subestime o poder da trilha sonora. Uma playlist bem pensada ou músicos ao vivo criam a atmosfera emocional da celebração. A música certa no momento certo transforma completamente a energia do evento.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">4. Cuide dos pequenos detalhes</h2>
              <p>
                Guardanapos de tecido ao invés de papel, nomes escritos à mão, um presente surpresa para cada convidado, flores frescas no banheiro. São esses detalhes inesperados que elevam uma festa comum a uma celebração memorável.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">5. Timing é tudo</h2>
              <p>
                Respeite o ritmo natural de uma celebração. Não apresse os momentos importantes nem deixe lacunas muito longas. Uma boa festa tem fluxo: acolhimento caloroso, momentos de clímax emocional e despedida memorável.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">6. Personalize tudo que puder</h2>
              <p>
                Elementos personalizados mostram cuidado e atenção. Drinks com nomes especiais, menu inspirado em histórias pessoais, playlist com músicas significativas. Quanto mais pessoal, mais emocionante.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">7. Contrate profissionais de confiança</h2>
              <p>
                Um evento com estilo depende de profissionais experientes. Fotógrafo, decorador, buffet - escolha baseado em portfólio, referências e feeling pessoal. A equipe certa transforma sua visão em realidade.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">8. Esteja presente</h2>
              <p>
                A dica mais importante: delegue a execução e esteja presente emocionalmente. Eventos são sobre conexão humana. Se você está estressado com logística, perde a essência da celebração. Confie em sua equipe e aproveite cada momento.
              </p>

              <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mt-8">
                <h3 className="font-serif text-2xl text-gray-800 mb-4">A essência de celebrar</h3>
                <p>
                  Na Essenzia, acreditamos que celebrar com estilo é celebrar com coração. Cada evento que criamos carrega nossa assinatura: atenção genuína aos detalhes, execução impecável e, acima de tudo, emoção. Porque no final, o que fica são as memórias e os sentimentos compartilhados.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link 
                to="/contato"
                className="inline-block px-8 py-4 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light text-lg"
              >
                Vamos criar juntos
              </Link>
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </div>
  );
}
