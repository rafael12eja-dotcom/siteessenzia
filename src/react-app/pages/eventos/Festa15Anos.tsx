import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function Festa15Anos() {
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
              alt="Festa de 15 Anos - Pai e filha dançando valsa"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
          </div>

          <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Festa de 15 Anos
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 font-light text-xl leading-relaxed mb-8">
              Uma data marcante merece uma celebração inesquecível. Criamos debutas glamourosas e modernas, onde cada detalhe celebra essa transição especial.
            </p>

            <h2 className="font-serif text-3xl text-gray-800 mt-12 mb-6">Experiência Completa</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Cerimônia</h3>
                <p className="text-gray-600 font-light">
                  Momentos especiais com valsa, entrega de rosas e todos os rituais tradicionais personalizados.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Decoração Temática</h3>
                <p className="text-gray-600 font-light">
                  Ambientação glamourosa com luz dourada, flores elegantes e detalhes refinados.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Pista de Dança</h3>
                <p className="text-gray-600 font-light">
                  DJ profissional, iluminação especial e pista preparada para uma noite inesquecível.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Recepção</h3>
                <p className="text-gray-600 font-light">
                  Welcome drinks, buffet sofisticado e mesa de doces digna de princesa.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mb-12">
              <h2 className="font-serif text-3xl text-gray-800 mb-4">Diferenciais Essenzia</h2>
              <ul className="space-y-3 text-gray-600 font-light">
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Consultoria para escolha de vestido e maquiagem</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Coreografia personalizada para a valsa</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Fotografia e filmagem profissional</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Coordenação completa no dia do evento</span>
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
