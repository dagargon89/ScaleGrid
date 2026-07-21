import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Servicios from "./pages/Servicios.jsx";
import Portafolio from "./pages/Portafolio.jsx";
import CasoEstudio from "./pages/CasoEstudio.jsx";
import SobreMi from "./pages/SobreMi.jsx";
import Blog from "./pages/Blog.jsx";
import BlogPost from "./pages/BlogPost.jsx";
import Contacto from "./pages/Contacto.jsx";
import { AvisoPrivacidad, Terminos } from "./pages/Legal.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/portafolio" element={<Portafolio />} />
        <Route path="/portafolio/:slug" element={<CasoEstudio />} />
        <Route path="/sobre-mi" element={<SobreMi />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/aviso-privacidad" element={<AvisoPrivacidad />} />
        <Route path="/terminos" element={<Terminos />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
