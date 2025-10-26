import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import Eventos from "@/react-app/pages/Eventos";
import Portfolio from "@/react-app/pages/Portfolio";
import Blog from "@/react-app/pages/Blog";
import Contato from "@/react-app/pages/Contato";

// Event Pages
import FestaInfantil from "@/react-app/pages/eventos/FestaInfantil";
import AniversarioAdulto from "@/react-app/pages/eventos/AniversarioAdulto";
import Festa15Anos from "@/react-app/pages/eventos/Festa15Anos";
import Casamento from "@/react-app/pages/eventos/Casamento";
import ChurrascoPiscina from "@/react-app/pages/eventos/ChurrascoPiscina";
import FestaEscolar from "@/react-app/pages/eventos/FestaEscolar";
import HomeFest from "@/react-app/pages/eventos/HomeFest";

// Blog Pages
import TendenciasFestaInfantil from "@/react-app/pages/blog/TendenciasFestaInfantil";
import MiniWeddingPerfeito from "@/react-app/pages/blog/MiniWeddingPerfeito";
import DecoracaoSofisticada from "@/react-app/pages/blog/DecoracaoSofisticada";
import CelebrarComEstilo from "@/react-app/pages/blog/CelebrarComEstilo";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contato" element={<Contato />} />
        
        {/* Event Routes */}
        <Route path="/eventos/festa-infantil" element={<FestaInfantil />} />
        <Route path="/eventos/aniversario-adulto" element={<AniversarioAdulto />} />
        <Route path="/eventos/festa-15-anos" element={<Festa15Anos />} />
        <Route path="/eventos/casamento" element={<Casamento />} />
        <Route path="/eventos/churrasco-piscina" element={<ChurrascoPiscina />} />
        <Route path="/eventos/festa-escolar" element={<FestaEscolar />} />
        <Route path="/eventos/home-fest" element={<HomeFest />} />
        
        {/* Blog Routes */}
        <Route path="/blog/tendencias-festas-infantis" element={<TendenciasFestaInfantil />} />
        <Route path="/blog/mini-wedding-perfeito" element={<MiniWeddingPerfeito />} />
        <Route path="/blog/decoracao-sofisticada" element={<DecoracaoSofisticada />} />
        <Route path="/blog/celebrar-com-estilo" element={<CelebrarComEstilo />} />
      </Routes>
    </Router>
  );
}
