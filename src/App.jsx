import { useState } from "react";
import Header from "./components/Header";
import MobileDrawer from "./components/MobileDrawer";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import HomePage from "./pages/HomePage";
import ServicePage from "./pages/ServicePage";
import QuoterPage from "./pages/QuoterPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import MaintenancePage from "./pages/MaintenancePage";
import NotFoundPage from "./pages/NotFoundPage";
import { findRoute } from "./routes";
import { FORM_SERVICES, getServicePage } from "./content/services";
import { useReveal } from "./hooks/useReveal";

// `path` llega como prop para que el prerender y el navegador rendericen lo mismo.
export default function App({ path }) {
  const route = findRoute(path);
  const page = getServicePage(route.service);
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Los botones de planes y de cada landing preseleccionan el servicio en el formulario.
  const [service, setService] = useState(page?.formService ?? FORM_SERVICES[0]);

  useReveal();

  // Modo próximamente: página única, sin el header ni el footer del sitio.
  if (route.comingSoon || route.maintenance) {
    return (
      <div className="lx">
        {route.maintenance
          ? <MaintenancePage />
          : <ComingSoonPage service={service} onServiceChange={setService} />}
        <WhatsAppButton />
      </div>
    );
  }

  // .lx aplica el lenguaje visual del sitio (tarjetas redondeadas, títulos centrados).
  return (
    <div className="lx">
      <Header onMenuOpen={() => setDrawerOpen(true)} />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main>
        {route.notFound
          ? <NotFoundPage />
          : route.quoter
          ? <QuoterPage />
          : page
          ? <ServicePage page={page} service={service} onServiceChange={setService} />
          : <HomePage service={service} onServiceChange={setService} />}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
