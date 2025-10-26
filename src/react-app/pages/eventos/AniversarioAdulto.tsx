import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function AniversarioAdulto() {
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
              src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/aniversario-adulto.jpg"
              alt="Aniversário Adulto"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
          </div>

          <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Aniversário Adulto
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 font-light text-xl leading-relaxed mb-8">
              Celebre sua vida com estilo e sofisticação. Criamos experiências únicas para aniversários adultos, combinando elegância, bom gosto e personalização.
            </p>

            <h2 className="font-serif text-3xl text-gray-800 mt-12 mb-6">Serviços Inclusos</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Buffet Premium</h3>
                <p className="text-gray-600 font-light">
                  Cardápio sofisticado com opções variadas, desde finger foods até pratos principais elaborados.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Ambientação</h3>
                <p className="text-gray-600 font-light">
                  Decoração elegante e aconchegante, com clima intimista e refinado para você e seus convidados.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Som e Iluminação</h3>
                <p className="text-gray-600 font-light">
                  Sistema de som profissional e iluminação especial para criar o clima perfeito.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Bar Premium</h3>
                <p className="text-gray-600 font-light">
                  Seleção de bebidas e drinks especiais para brindar sua celebração.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mb-12">
              <h2 className="font-serif text-3xl text-gray-800 mb-4">Estilos de Celebração</h2>
              <ul className="space-y-3 text-gray-600 font-light">
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Jantar intimista para amigos próximos</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Festa lounge com DJ e pista de dança</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Celebração temática personalizada</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Evento corporativo elegante</span>
                </li>
              </ul>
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
