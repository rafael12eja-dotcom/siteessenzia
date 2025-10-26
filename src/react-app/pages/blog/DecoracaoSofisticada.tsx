import { useEffect } from 'react';
import { Link } from 'react-router';
import Header from '@/react-app/components/Header';
import Footer from '@/react-app/components/Footer';

export default function DecoracaoSofisticada() {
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
                src="https://mocha-cdn.com/019a0e67-94a8-730f-82b6-e37aa48c5cb1/blog-decoracao.jpg"
                alt="Decoração sofisticada para casa"
                className="w-full h-96 object-cover rounded-lg shadow-2xl"
              />
            </div>

            <div className="mb-8">
              <p className="text-[#D4AF37] text-sm font-light mb-4">5 de outubro, 2024</p>
              <h1 className="font-serif text-5xl md:text-6xl text-gray-800 mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
                Decoração sofisticada para casa
              </h1>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-600 font-light leading-relaxed">
              <p className="text-xl">
                Transformar sua casa em um espaço elegante para receber não precisa ser complicado. Com as escolhas certas, você cria um ambiente sofisticado que impressiona seus convidados.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Iluminação: o segredo da elegância</h2>
              <p>
                A iluminação é o elemento mais importante. Substitua luzes brancas e fortes por lâmpadas quentes e dimmerizáveis. Velas em diferentes alturas criam pontos de luz intimistas e românticos. Luminárias estratégicas destacam obras de arte e cantos especiais.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Paleta de cores neutras</h2>
              <p>
                Tons de bege, branco marfim, cinza claro e dourado translúcido criam uma base sofisticada. Esses tons permitem que outros elementos como flores, comida e até mesmo a roupa dos convidados se destaquem naturalmente.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Flores naturais estratégicas</h2>
              <p>
                Invista em poucos arranjos florais impactantes ao invés de muitos pequenos. Rosas brancas, eucaliptos, folhagens tropicais ou mesmo galhos secos em vasos elegantes trazem vida e sofisticação ao ambiente.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Texturas que encantam</h2>
              <p>
                Combine diferentes texturas: linho nas toalhas, veludo nas almofadas, madeira nas tábuas de servir, vidro nos copos e metais nos detalhes. Essa mistura cria profundidade visual e interesse tátil.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Mesa posta com intenção</h2>
              <p>
                Uma mesa bem posta é arte. Use guardanapos de tecido com argolas elegantes, prataria coordenada, cristais e louças clássicas. Pequenos cartões com nomes escritos à mão adicionam um toque pessoal refinado.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Menos é mais</h2>
              <p>
                Antes da festa, remova o excesso. Organize prateleiras, guarde objetos pessoais e deixe apenas o essencial à vista. Espaços limpos e organizados naturalmente parecem mais elegantes e acolhedores.
              </p>

              <h2 className="font-serif text-3xl text-gray-800 mt-8 mb-4">Aromas sutis</h2>
              <p>
                Fragrâncias ambientes fazem diferença. Opte por velas aromáticas de qualidade com notas de lavanda, baunilha ou madeira. Evite perfumes muito fortes que possam competir com o aroma da comida.
              </p>

              <div className="bg-gradient-to-br from-[#D4AF37]/10 to-white p-8 rounded-lg mt-8">
                <h3 className="font-serif text-2xl text-gray-800 mb-4">Deixe a Essenzia transformar sua casa</h3>
                <p>
                  Nossa equipe especializada pode transformar qualquer ambiente residencial em um espaço digno de revista. Trazemos todos os elementos necessários e cuidamos de cada detalhe para que você apenas aproveite com seus convidados.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link 
                to="/contato"
                className="inline-block px-8 py-4 bg-[#D4AF37] text-white rounded-full hover:bg-[#C19B2F] transition-colors font-light text-lg"
              >
                Solicite uma consultoria
              </Link>
            </div>
          </article>
        </div>
      </div>

      <Footer />
    </div>
  );
}
