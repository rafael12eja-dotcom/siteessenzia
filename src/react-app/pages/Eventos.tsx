import { useEffect } from 'react';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import EventCard from '@/react-app/components/EventCard';

export default function Eventos() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const events = [
    {
      title: 'Festa Infantil',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-2.jpg',
      link: '/eventos/festa-infantil'
    },
    {
      title: 'Aniversário Adulto',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/aniversario-adulto.jpg',
      link: '/eventos/aniversario-adulto'
    },
    {
      title: 'Festa de 15 Anos',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-3.jpg',
      link: '/eventos/festa-15-anos'
    },
    {
      title: 'Casamento & Mini Wedding',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/casamento.jpg',
      link: '/eventos/casamento'
    },
    {
      title: 'Churrasco & Piscina',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/churrasco-piscina.jpg',
      link: '/eventos/churrasco-piscina'
    },
    {
      title: 'Festa Escolar',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-4.jpg',
      link: '/eventos/festa-escolar'
    },
    {
      title: 'Home Fest Personalizado',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/home-fest-new.jpg',
      link: '/eventos/home-fest'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF5EC]">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Nossos Eventos
            </h1>
            <p className="text-gray-600 text-xl font-light max-w-3xl mx-auto">
              Do sonho à realização, criamos experiências personalizadas para cada momento especial da sua vida.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
