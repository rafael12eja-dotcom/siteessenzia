import { Instagram, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#D4AF37]/20 to-[#FAF5EC] py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <img 
              src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/logo-essenzia-final.png" 
              alt="Essenzia Eventos" 
              className="h-16 w-auto mb-4"
            />
            <p className="text-gray-600 font-light italic">
              "Celebrar é a nossa essência."
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-4 text-gray-800">Navegação</h3>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-gray-600 hover:text-[#D4AF37] transition-colors font-light">
                Home
              </Link>
              <Link to="/eventos" className="text-gray-600 hover:text-[#D4AF37] transition-colors font-light">
                Eventos
              </Link>
              <Link to="/portfolio" className="text-gray-600 hover:text-[#D4AF37] transition-colors font-light">
                Portfólio
              </Link>
              <Link to="/blog" className="text-gray-600 hover:text-[#D4AF37] transition-colors font-light">
                Blog
              </Link>
              <Link to="/contato" className="text-gray-600 hover:text-[#D4AF37] transition-colors font-light">
                Contato
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg mb-4 text-gray-800">Contato</h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-gray-600 font-light">
                <MapPin size={18} className="text-[#D4AF37]" />
                <span>Belo Horizonte - MG</span>
              </div>
              <a 
                href="https://wa.me/5531992898406" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-[#D4AF37] transition-colors font-light"
              >
                <Phone size={18} className="text-[#D4AF37]" />
                <span>(31) 99289-8406</span>
              </a>
              <a 
                href="mailto:contato@aessenziaeventos.com.br"
                className="flex items-center gap-2 text-gray-600 hover:text-[#D4AF37] transition-colors font-light"
              >
                <Mail size={18} className="text-[#D4AF37]" />
                <span>contato@aessenziaeventos.com.br</span>
              </a>
              <a 
                href="https://instagram.com/essenziaeventos" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-gray-600 hover:text-[#D4AF37] transition-colors font-light"
              >
                <Instagram size={18} className="text-[#D4AF37]" />
                <span>@essenziaeventos</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-300 pt-6 text-center text-gray-600 font-light text-sm">
          <p>Copyright © 2024 – Essenzia Eventos</p>
        </div>
      </div>
    </footer>
  );
}
