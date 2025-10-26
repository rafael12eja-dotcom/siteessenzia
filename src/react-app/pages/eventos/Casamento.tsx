import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function Casamento() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF5EC]">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="mb-12">
            <Link to="/eventos" className="text-[#D4AF37] hover:text-[#C19B2F] font-light">
              ← Voltar para Eventos
            </Link>
          </div>

          <div className="mb-12">
            <img 
              src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/casamento.jpg"
              alt="Casamento e Mini Wedding"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
          </div>

          <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Casamento & Mini Wedding
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 font-light text-xl leading-relaxed mb-8">
              O dia mais importante da sua vida merece ser perfeito. Cuidamos de cada detalhe para que você viva momentos inesquecíveis ao lado de quem mais ama.
            </p>

            <h2 className="font-serif text-3xl text-gray-800 mt-12 mb-6">Serviços Completos</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Decoração</h3>
                <p className="text-gray-600 font-light">
                  Flores brancas e douradas, arranjos elegantes e ambientação romântica com luz natural.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Buffet Exclusivo</h3>
                <p className="text-gray-600 font-light">
                  Menu personalizado com opções sofisticadas para encantar seus convidados.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Assessoria</h3>
                <p className="text-gray-600 font-light">
                  Coordenação completa desde o planejamento até a execução no grande dia.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Ambientação</h3>
                <p className="text-gray-600 font-light">
                  Espaços preparados com elegância, desde a cerimônia até a festa.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mb-12">
              <h2 className="font-serif text-3xl text-gray-800 mb-4">Opções de Celebração</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl text-gray-800 mb-2">Mini Wedding</h3>
                  <p className="text-gray-600 font-light">
                    Cerimônias intimistas com até 50 convidados, perfeitas para casais que buscam um momento mais pessoal e exclusivo.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-gray-800 mb-2">Casamento Tradicional</h3>
                  <p className="text-gray-600 font-light">
                    Celebrações completas com toda a estrutura necessária para receber seus familiares e amigos com elegância.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl text-gray-800 mb-2">Casamento ao Ar Livre</h3>
                  <p className="text-gray-600 font-light">
                    Cerimônias em jardins e espaços externos com luz natural e cenários deslumbrantes.
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link 
                to="/contato"
                className="inline-block px-8 py-4 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light text-lg"
              >
                Solicite um Orçamento
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
