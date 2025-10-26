import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Instagram } from 'lucide-react';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    tipoEvento: '',
    mensagem: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      tipoEvento: '',
      mensagem: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF5EC]">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Entre em Contato
            </h1>
            <p className="text-gray-600 text-xl font-light max-w-3xl mx-auto">
              Vamos conversar sobre o seu próximo evento especial
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-3xl text-gray-800 mb-6">
                  Fale Conosco
                </h2>
                <p className="text-gray-600 font-light leading-relaxed mb-8">
                  Estamos prontos para transformar suas ideias em realidade. Entre em contato e vamos criar juntos uma celebração inesquecível.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800 mb-1">Localização</h3>
                    <p className="text-gray-600 font-light">Belo Horizonte - MG</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800 mb-1">Telefone / WhatsApp</h3>
                    <a 
                      href="https://wa.me/5531992898406" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-600 font-light hover:text-[#D4AF37] transition-colors"
                    >
                      (31) 99289-8406
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800 mb-1">E-mail</h3>
                    <a 
                      href="mailto:contato@aessenziaeventos.com.br"
                      className="text-gray-600 font-light hover:text-[#D4AF37] transition-colors"
                    >
                      contato@aessenziaeventos.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/10 flex items-center justify-center flex-shrink-0">
                    <Instagram className="text-[#D4AF37]" size={24} />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-800 mb-1">Instagram</h3>
                    <a 
                      href="https://instagram.com/essenziaeventos" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-600 font-light hover:text-[#D4AF37] transition-colors"
                    >
                      @essenziaeventos
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg shadow-xl p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="nome" className="block text-gray-700 font-light mb-2">
                    Nome Completo
                  </label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-700 font-light mb-2">
                    E-mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="telefone" className="block text-gray-700 font-light mb-2">
                    Telefone
                  </label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="tipoEvento" className="block text-gray-700 font-light mb-2">
                    Tipo de Evento
                  </label>
                  <select
                    id="tipoEvento"
                    name="tipoEvento"
                    value={formData.tipoEvento}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors"
                  >
                    <option value="">Selecione o tipo de evento</option>
                    <option value="festa-infantil">Festa Infantil</option>
                    <option value="aniversario-adulto">Aniversário Adulto</option>
                    <option value="festa-15-anos">Festa de 15 Anos</option>
                    <option value="casamento">Casamento & Mini Wedding</option>
                    <option value="churrasco">Churrasco & Piscina</option>
                    <option value="festa-escolar">Festa Escolar</option>
                    <option value="home-fest">Home Fest Personalizado</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mensagem" className="block text-gray-700 font-light mb-2">
                    Mensagem
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-[#D4AF37] text-white rounded-lg hover:bg-[#C19B2F] transition-colors font-light text-lg"
                >
                  Enviar Mensagem
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
