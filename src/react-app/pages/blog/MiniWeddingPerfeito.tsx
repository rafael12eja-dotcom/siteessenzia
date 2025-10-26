import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function MiniWeddingPerfeito() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF5EC]">
      <Header />
      
      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <Link to="/blog" className="text-[#D4AF37] hover:text-[#C19B2F] font-light">
              ← Voltar para Blog
            </Link>
          </div>

          <article>
            <div className="mb-12">
              <img 
                src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-mini-wedding.jpg"
                alt="Como criar um mini-wedding perfeito"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>

            <div className="mb-8">
              <p className="text-[#D4AF37] text-sm font-light mb-4">10 de outubro, 2024</p>
              <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Como criar um mini-wedding perfeito
              </h1>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-600 font-light leading-relaxed">
              <p className="text-xl">
                O mini-wedding conquistou o coração dos casais que buscam uma celebração íntima, pessoal e repleta de significado. Descubra como criar o seu dia perfeito.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">O que é um mini-wedding?</h2>
              <p>
                Um mini-wedding é uma celebração de casamento em formato reduzido, geralmente com até 50 convidados. Essa escolha permite investir mais em cada detalhe, criar momentos mais pessoais com os convidados e reduzir o estresse do planejamento.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Vantagens do mini-wedding</h2>
              <p>
                Além da economia significativa, o mini-wedding oferece maior flexibilidade na escolha do local, permite personalização total da experiência e cria um ambiente mais intimista onde você realmente consegue conversar com todos os presentes.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Escolha do local perfeito</h2>
              <p>
                Jardins particulares, restaurantes charmosos, quintais de família e espaços boutique são ideais. A escala menor permite usar locais que seriam impossíveis em casamentos tradicionais, como aquela casa de campo dos sonhos ou o jardim da avó.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Decoração que encanta</h2>
              <p>
                Com menos convidados, você pode investir em flores frescas abundantes, velas em profusão e peças de decoração de alta qualidade. Cada mesa pode ter um arranjo único, e a atenção aos detalhes faz toda a diferença.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Menu personalizado</h2>
              <p>
                Esqueça o buffet tradicional. No mini-wedding, você pode oferecer um menu degustação de restaurante, servido à mesa com toda elegância. Considere incluir a história de cada prato ou harmonização com vinhos especiais.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Momento cerimônia</h2>
              <p>
                A cerimônia pode ser mais pessoal e emocionante. Votos personalizados, músicas ao vivo, leituras de familiares queridos e rituais significativos ganham ainda mais destaque em um grupo menor.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Experiências compartilhadas</h2>
              <p>
                Considere criar experiências coletivas: um workshop de coquetelaria, degustação de vinhos ou mesmo um jogo colaborativo. Esses momentos criam memórias únicas para todos os presentes.
              </p>

              <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mt-8">
                <h3 className="font-serif text-2xl text-gray-800 mb-4">Essenzia: especialistas em mini-weddings</h3>
                <p>
                  Com mais de 25 anos de experiência, sabemos exatamente como transformar um mini-wedding em uma celebração grandiosa na emoção, mesmo que intimista no tamanho. Cada detalhe é pensado para criar um dia verdadeiramente inesquecível.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link 
                to="/contato"
                className="inline-block px-8 py-4 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light text-lg"
              >
                Planeje seu mini-wedding
              </Link>
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </div>
  );
}
