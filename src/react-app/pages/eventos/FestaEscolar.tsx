import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function FestaEscolar() {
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
              src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-2.jpg"
              alt="Festa Escolar com crianças celebrando aniversário"
              className="w-full h-96 object-cover rounded-lg shadow-2xl"
            />
          </div>

          <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
            Festa Escolar
          </h1>

          <div className="prose prose-lg max-w-none">
            <p className="text-gray-600 font-light text-xl leading-relaxed mb-8">
              Celebrações escolares que marcam momentos importantes na vida dos estudantes. Organizamos formaturas, festas de confraternização e eventos especiais.
            </p>

            <h2 className="font-serif text-3xl text-gray-800 mt-12 mb-6">Nossos Serviços</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Temas Personalizados</h3>
                <p className="text-gray-600 font-light">
                  Decoração criativa adaptada à identidade da escola e ao tema escolhido pelos alunos.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Logística Completa</h3>
                <p className="text-gray-600 font-light">
                  Coordenação de entrada, recepção e fluxo de convidados para garantir segurança e organização.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Entretenimento</h3>
                <p className="text-gray-600 font-light">
                  DJ, pista de dança e atividades interativas para garantir diversão para todos.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="font-serif text-xl text-gray-800 mb-3">Pacotes por Turma</h3>
                <p className="text-gray-600 font-light">
                  Opções flexíveis de pacotes que cabem no orçamento da turma, sem abrir mão da qualidade.
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mb-12">
              <h2 className="font-serif text-3xl text-gray-800 mb-4">Tipos de Eventos Escolares</h2>
              <ul className="space-y-3 text-gray-600 font-light">
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Formaturas de fundamental e médio</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Festas de confraternização</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Eventos temáticos escolares</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#D4AF37] mr-3">•</span>
                  <span>Celebrações de fim de ano</span>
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
