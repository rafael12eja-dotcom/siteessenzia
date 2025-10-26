import { useEffect } from 'react';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function Portfolio() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const portfolioImages = [
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/hero-celebration.jpg', name: 'Celebração Elegante' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/casamento.jpg', name: 'Mini Wedding' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/aniversario-adulto.jpg', name: 'Aniversário Premium' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/churrasco-piscina.jpg', name: 'Festa na Piscina' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/home-fest.jpg', name: 'Home Fest' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-1.jpg', name: 'Detalhes Florais' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-2.jpg', name: 'Bolo de Celebração' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-3.jpg', name: 'Brinde Especial' },
    { url: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-4.jpg', name: 'Momentos Felizes' },
    { url: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?w=800', name: 'Festa Infantil' },
    { url: 'https://images.unsplash.com/photo-1519167758481-83f29da8c466?w=800', name: 'Festa de 15 Anos' },
    { url: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800', name: 'Celebração Escolar' }
  ];

  return (
    <div className="min-h-screen bg-[#FAF5EC]">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Portfólio
            </h1>
            <p className="text-gray-600 text-xl font-light max-w-3xl mx-auto">
              Momentos que transformamos em memórias inesquecíveis
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioImages.map((item, index) => (
              <div 
                key={index}
                className="group relative aspect-square overflow-hidden rounded-lg shadow-lg cursor-pointer"
              >
                <img 
                  src={item.url}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 w-full">
                    <h3 className="text-white font-serif text-xl">{item.name}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
