import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function HomeFest() {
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
              src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/home-fest-new.jpg"
              alt="Home Fest Personalizado - evento íntimo em casa"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
          </div>

          <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Home Fest Personalizado
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 font-light text-xl leading-relaxed mb-8">
              Transforme sua casa em um espaço elegante e exclusivo. Criamos eventos personalizados que respeitam a intimidade do seu lar enquanto trazem sofisticação e estilo.
            </p>

            <h2 className="font-serif text-3xl text-gray-800 mt-12 mb-6">Personalização Total</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Ambientação Premium</h3>
                <p className="text-gray-600 font-light">
                  Transformamos cada cômodo da sua casa com decoração refinada e iluminação especial.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Catering Exclusivo</h3>
                <p className="text-gray-600 font-light">
                  Menu personalizado preparado e servido com elegância, adaptado ao seu gosto.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Mobiliário Elegante</h3>
                <p className="text-gray-600 font-light">
                  Locação de móveis sofisticados que complementam o estilo da sua casa.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Conceito Único</h3>
                <p className="text-gray-600 font-light">
                  Cada Home Fest é único, criado especialmente para você e seu estilo de vida.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mb-12">
              <h2 className="font-serif text-3xl text-gray-800 mb-4">Por que escolher um Home Fest?</h2>
              <ul className="space-y-3 text-gray-600 font-light">
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Conforto e privacidade do seu próprio lar</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Flexibilidade total de horários</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Ambiente familiar e aconchegante</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Economia em relação a espaços tradicionais</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Personalização absoluta em cada detalhe</span>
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
