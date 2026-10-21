import { useState } from "react";
import Header from "./components/Header";
import MobileDrawer from "./components/MobileDrawer";
import Hero from "./components/Hero";
import TrustBand from "./components/TrustBand";
import Services from "./components/Services";
import Process from "./components/Process";
import Stats from "./components/Stats";
import Plans from "./components/Plans";
import Includes from "./components/Includes";
import Faq from "./components/Faq";
import CtaBand from "./components/CtaBand";
import Contact from "./components/Contact";
import { FORM_SERVICES } from "./content/services";
import Agenda from "./components/Agenda";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  // Los botones de planes preseleccionan el servicio en el formulario.
  const [service, setService] = useState(FORM_SERVICES[0]);

  useReveal();

  return (
    <>
      <Header onMenuOpen={() => setDrawerOpen(true)} />
      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <main>
        <Hero />
        <TrustBand />
        <Services />
        <Process />
        <Stats />
        <Plans onSelectService={setService} />
        <Includes />
        <Faq />
        <CtaBand />
        <Contact service={service} onServiceChange={setService} />
        <Agenda />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
