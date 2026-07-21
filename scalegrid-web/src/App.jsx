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
import { AuthProvider } from "./context/AuthContext.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminArticles from "./pages/admin/AdminArticles.jsx";
import AdminPortfolio from "./pages/admin/AdminPortfolio.jsx";
import AdminLeads from "./pages/admin/AdminLeads.jsx";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public site */}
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

        {/* Admin panel (no public chrome) */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="articulos" element={<AdminArticles />} />
          <Route path="portafolio" element={<AdminPortfolio />} />
          <Route path="leads" element={<AdminLeads />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
