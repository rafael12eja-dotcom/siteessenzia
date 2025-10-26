import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';
import EventCard from '@/react-app/components/EventCard';

export default function Home() {
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Inter:wght@300;400;500&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);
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
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-2.jpg',
      link: '/eventos/festa-escolar'
    },
    {
      title: 'Home Fest Personalizado',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/home-fest-new.jpg',
      link: '/eventos/home-fest'
    }
  ];

  const gallery = [
    'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-1.jpg',
    'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-2.jpg',
    'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-3.jpg',
    'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-4.jpg'
  ];

  const blogPosts = [
    {
      title: 'Tendências em festas infantis',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/galeria-2.jpg',
      link: '/blog/tendencias-festas-infantis'
    },
    {
      title: 'Como criar um mini-wedding perfeito',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-mini-wedding.jpg',
      link: '/blog/mini-wedding-perfeito'
    },
    {
      title: 'Decoração sofisticada para casa',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-decoracao.jpg',
      link: '/blog/decoracao-sofisticada'
    },
    {
      title: 'Dicas Essenzia: como celebrar com estilo',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-dicas-estilo.jpg',
      link: '/blog/celebrar-com-estilo'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF5EC]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Header />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/hero-celebration-new.jpg"
            alt="Celebração elegante em casa ao pôr do sol"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Transformamos momentos em<br />experiências inesquecíveis
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light max-w-3xl mx-auto">
            Mais de 25 anos criando eventos personalizados com a verdadeira Essenzia de celebrar.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/eventos"
              className="px-8 py-4 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light text-lg"
            >
              Conheça nossos eventos
            </Link>
            <Link 
              to="/contato"
              className="px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 transition-colors font-light text-lg border border-white/40"
            >
              Solicite seu orçamento
            </Link>
          </div>
        </div>
      </section>

      {/* Seção de Destaque */}
      <section className="py-24 bg-gradient-to-br from-[#D4AF37]/10 to-[#FAF5EC]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-gray-800 italic" style={{ fontFamily: "'Playfair Display', serif" }}>
            "A Essenzia está em celebrar cada detalhe."
          </h2>
        </div>
      </section>

      {/* Tipos de Eventos */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-gray-800 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Tipos de Eventos
            </h2>
            <p className="text-gray-600 text-lg font-light max-w-2xl mx-auto">
              Cada celebração merece atenção especial. Descubra como podemos transformar seu evento em uma experiência única.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <EventCard key={index} {...event} />
            ))}
          </div>
        </div>
      </section>

      {/* Nossa Essência */}
      <section className="py-20 bg-[#FAF5EC]">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img 
                src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/nossa-essencia.jpg"
                alt="Equipe Essenzia"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#D4AF37]/20 to-transparent rounded-lg" />
            </div>

            <div>
              <h2 className="font-serif text-4xl md:text-5xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Nossa Essência
              </h2>
              <p className="text-gray-700 text-lg font-light leading-relaxed mb-6">
                Celebrar é a nossa essência.
              </p>
              <p className="text-gray-600 text-lg font-light leading-relaxed">
                Com mais de 25 anos de experiência, unimos tradição, criatividade e emoção para transformar sonhos em experiências inesquecíveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de Inspiração */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-gray-800 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Galeria de Inspiração
            </h2>
            <p className="text-gray-600 text-lg font-light">
              Detalhes que fazem a diferença
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg shadow-lg group">
                <img 
                  src={image}
                  alt={`Galeria ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-20 bg-[#FAF5EC]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl md:text-5xl text-gray-800 mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Blog Essenzia
            </h2>
            <p className="text-gray-600 text-lg font-light">
              Inspiração e dicas para seus eventos
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {blogPosts.map((post, index) => (
              <Link 
                key={index}
                to={post.link}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-xl text-gray-800 mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {post.title}
                  </h3>
                  <span className="text-[#D4AF37] font-light text-sm">
                    Leia mais →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
