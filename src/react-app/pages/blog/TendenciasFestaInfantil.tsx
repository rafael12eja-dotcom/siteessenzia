import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function TendenciasFestaInfantil() {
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
                src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-2.jpg"
                alt="Tendências em festas infantis com bolo elegante"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>

            <div className="mb-8">
              <p className="text-[#D4AF37] text-sm font-light mb-4">15 de outubro, 2024</p>
              <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Tendências em festas infantis
              </h1>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-600 font-light leading-relaxed">
              <p className="text-xl">
                O universo das festas infantis está em constante evolução, e 2024 trouxe tendências que combinam modernidade, sustentabilidade e, acima de tudo, experiências memoráveis para as crianças.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">1. Paletas de cores suaves</h2>
              <p>
                As cores vibrantes estão dando lugar a tons pastel e neutros. Bege, rosa antigo, azul sage e terracota criam ambientes sofisticados que encantam tanto crianças quanto adultos. Essa tendência traz um ar contemporâneo e elegante às celebrações.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">2. Decoração minimalista</h2>
              <p>
                Menos é mais. A decoração minimalista com elementos naturais e orgânicos está em alta. Balões em tons neutros, arranjos florais simples e peças de madeira criam um ambiente clean e moderno, longe do excesso de personagens licenciados.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">3. Experiências interativas</h2>
              <p>
                As crianças de hoje buscam mais do que apenas uma festa – querem vivenciar experiências. Ateliês de arte, oficinas culinárias kids, estações de slime e cantinhos de ciência são alguns dos destaques que transformam a festa em uma aventura educativa.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">4. Sustentabilidade em foco</h2>
              <p>
                Pais conscientes estão optando por festas mais sustentáveis. Decoração reutilizável, lembrancinhas úteis, doces caseiros e redução de plástico descartável são escolhas que fazem diferença e ensinam valores importantes às crianças.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">5. Mesas de doces artesanais</h2>
              <p>
                Os doces personalizados ganharam sofisticação. Macarons, cookies decorados à mão, bolos naked cake e sobremesas em potinhos elegantes substituem os tradicionais docinhos coloridos, criando uma mesa visualmente impecável.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">6. Festas ao ar livre</h2>
              <p>
                Jardins, quintais e áreas verdes se tornaram os cenários favoritos. A luz natural, o contato com a natureza e o espaço para brincadeiras livres criam um ambiente perfeito para celebrações infantis.
              </p>

              <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mt-8">
                <h3 className="font-serif text-2xl text-gray-800 mb-4">A Essenzia está na vanguarda</h3>
                <p>
                  Na Essenzia Eventos, acompanhamos todas essas tendências e as adaptamos ao estilo único de cada família. Criamos festas infantis que são verdadeiras obras de arte, onde cada detalhe é pensado para proporcionar momentos inesquecíveis.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link 
                to="/contato"
                className="inline-block px-8 py-4 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light text-lg"
              >
                Planeje sua festa infantil
              </Link>
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </div>
  );
}
