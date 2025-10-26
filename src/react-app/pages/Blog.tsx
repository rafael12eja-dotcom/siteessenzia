import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function Blog() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const blogPosts = [
    {
      title: 'Tendências em festas infantis',
      excerpt: 'Descubra as últimas tendências em decoração e animação para criar festas infantis memoráveis e modernas.',
      image: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=800',
      link: '/blog/tendencias-festas-infantis',
      date: '15 de outubro, 2024'
    },
    {
      title: 'Como criar um mini-wedding perfeito',
      excerpt: 'O guia completo para planejar um casamento íntimo com todos os detalhes de uma grande celebração.',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-mini-wedding.jpg',
      link: '/blog/mini-wedding-perfeito',
      date: '10 de outubro, 2024'
    },
    {
      title: 'Decoração sofisticada para casa',
      excerpt: 'Transforme sua casa em um espaço elegante para receber com estilo e sofisticação.',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-decoracao.jpg',
      link: '/blog/decoracao-sofisticada',
      date: '5 de outubro, 2024'
    },
    {
      title: 'Dicas Essenzia: como celebrar com estilo',
      excerpt: 'Nossas melhores dicas para criar celebrações inesquecíveis com elegância e personalidade.',
      image: 'https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-dicas-estilo.jpg',
      link: '/blog/celebrar-com-estilo',
      date: '1 de outubro, 2024'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF5EC]">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Blog Essenzia
            </h1>
            <p className="text-gray-600 text-xl font-light max-w-3xl mx-auto">
              Inspiração, dicas e tendências para tornar seus eventos ainda mais especiais
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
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
                <div className="p-8">
                  <p className="text-[#D4AF37] text-sm font-light mb-3">{post.date}</p>
                  <h2 className="font-serif text-2xl text-gray-800 mb-4 group-hover:text-[#D4AF37] transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 font-light leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <span className="text-[#D4AF37] font-light">
                    Leia mais →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
