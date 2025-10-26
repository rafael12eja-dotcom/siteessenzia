import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img 
              src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/logo-essenzia-final.png" 
              alt="Essenzia Eventos" 
              className="h-12 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Home
            </Link>
            <Link to="/eventos" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Eventos
            </Link>
            <Link to="/portfolio" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Portfólio
            </Link>
            <Link to="/blog" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Blog
            </Link>
            <Link to="/contato" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Contato
            </Link>
            <Link 
              to="/contato" 
              className="px-6 py-2 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light"
            >
              Solicite seu orçamento
            </Link>
          </nav>

          <button 
            className="md:hidden text-gray-800"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <Link to="/" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Home
            </Link>
            <Link to="/eventos" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Eventos
            </Link>
            <Link to="/portfolio" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Portfólio
            </Link>
            <Link to="/blog" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Blog
            </Link>
            <Link to="/contato" className="text-gray-800 hover:text-[#D4AF37] transition-colors font-light">
              Contato
            </Link>
            <Link 
              to="/contato" 
              className="px-6 py-2 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light text-center"
            >
              Solicite seu orçamento
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
