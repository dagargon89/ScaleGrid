import Hero from "../components/Hero";
import TrustBand from "../components/TrustBand";
import Services from "../components/Services";
import Process from "../components/Process";
import Stats from "../components/Stats";
import Plans from "../components/Plans";
import Includes from "../components/Includes";
import Faq from "../components/Faq";
import CtaBand from "../components/CtaBand";
import Contact from "../components/Contact";
import Agenda from "../components/Agenda";

export default function HomePage({ service, onServiceChange }) {
  return (
    <>
      <Hero />
      <TrustBand />
      <Services />
      <Process />
      <Stats />
      <Plans onSelectService={onServiceChange} />
      <Includes />
      <Faq />
      <CtaBand />
      <Contact service={service} onServiceChange={onServiceChange} />
      <Agenda />
    </>
  );
}
