import { useLang } from "../context/LanguageContext.jsx";
import { useReveal } from "../hooks/useReveal.js";
import { PageHero } from "./Servicios.jsx";

// Shared renderer for legal pages. Content is passed in per-language as an
// array of { h, p:[...] } blocks. These are review-ready templates: replace
// the bracketed [ ... ] placeholders with the studio's real legal details.
export function LegalPage({ titleKey, updated, content }) {
  const { T, lang } = useLang();
  useReveal([lang]);
  const blocks = content[lang] || content.es;

  return (
    <>
      <PageHero tag={null} title={titleKey} lead={null} />
      <section className="sec">
        <div className="wrap sec-inner legal-page">
          <p className="mono legal-updated reveal">{T("lg_updated")}: {updated}</p>
          {blocks.map((b, i) => (
            <div key={i} className="legal-block reveal">
              {b.h && <h2>{b.h}</h2>}
              {b.p.map((para, j) => <p key={j}>{para}</p>)}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function AvisoPrivacidad() {
  return (
    <LegalPage
      titleKey="lg_privacy_title"
      updated="2026-07-21"
      content={{
        es: [
          { h: null, p: ["En ScaleGrid Tech (\"nosotros\") valoramos tu privacidad. Este Aviso describe cómo recabamos, usamos y protegemos tus datos personales, en cumplimiento de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) de México."] },
          { h: "Responsable", p: ["ScaleGrid Tech, con domicilio en [dirección], es responsable del tratamiento de tus datos personales. Para cualquier asunto relacionado, escribe a hola@scalegrid.studio."] },
          { h: "Datos que recabamos", p: ["Recabamos los datos que nos proporcionas voluntariamente a través del formulario de contacto: nombre, empresa, correo electrónico, tipo de servicio de interés, presupuesto estimado y el mensaje que nos envíes."] },
          { h: "Finalidades", p: ["Usamos tus datos para: (1) responder a tu solicitud y contactarte, (2) elaborar una propuesta o cotización, y (3) dar seguimiento comercial al proyecto. No usamos tus datos para finalidades distintas sin tu consentimiento."] },
          { h: "Transferencias", p: ["No transferimos tus datos personales a terceros, salvo cuando sea legalmente requerido o necesario para prestar el servicio que solicitaste (por ejemplo, proveedores de correo o infraestructura), quienes están obligados a mantener la confidencialidad."] },
          { h: "Derechos ARCO", p: ["Tienes derecho a Acceder, Rectificar, Cancelar u Oponerte al tratamiento de tus datos (derechos ARCO), así como a revocar tu consentimiento. Para ejercerlos, envía tu solicitud a hola@scalegrid.studio."] },
          { h: "Cambios al aviso", p: ["Podemos actualizar este Aviso de Privacidad. Publicaremos cualquier cambio en esta misma página con su fecha de actualización."] },
        ],
        en: [
          { h: null, p: ["At ScaleGrid Tech (\"we\") we value your privacy. This Notice describes how we collect, use and protect your personal data, in compliance with Mexico's Federal Law on Protection of Personal Data Held by Private Parties (LFPDPPP)."] },
          { h: "Controller", p: ["ScaleGrid Tech, located at [address], is responsible for processing your personal data. For any related matter, write to hola@scalegrid.studio."] },
          { h: "Data we collect", p: ["We collect the data you voluntarily provide through the contact form: name, company, email, service of interest, estimated budget and the message you send us."] },
          { h: "Purposes", p: ["We use your data to: (1) respond to your request and contact you, (2) prepare a proposal or quote, and (3) follow up commercially on the project. We do not use your data for other purposes without your consent."] },
          { h: "Transfers", p: ["We do not transfer your personal data to third parties, except where legally required or necessary to provide the service you requested (e.g. email or infrastructure providers), who are bound by confidentiality."] },
          { h: "ARCO rights", p: ["You have the right to Access, Rectify, Cancel or Oppose the processing of your data (ARCO rights), and to withdraw your consent. To exercise them, send your request to hola@scalegrid.studio."] },
          { h: "Changes to this notice", p: ["We may update this Privacy Notice. We will publish any changes on this page along with the update date."] },
        ],
      }}
    />
  );
}

export function Terminos() {
  return (
    <LegalPage
      titleKey="lg_terms_title"
      updated="2026-07-21"
      content={{
        es: [
          { h: null, p: ["Estos Términos y Condiciones regulan el uso del sitio web de ScaleGrid Tech y la contratación de sus servicios. Al utilizar este sitio, aceptas estos términos."] },
          { h: "Servicios", p: ["ScaleGrid Tech ofrece servicios de desarrollo web corporativo, desarrollo de MVPs y consultoría técnica. El alcance específico de cada proyecto se define en una propuesta o contrato individual."] },
          { h: "Propiedad del código", p: ["Salvo acuerdo distinto por escrito, al concluir y liquidar un proyecto entregamos al cliente la propiedad del código fuente, la documentación técnica y los accesos de infraestructura correspondientes."] },
          { h: "Propiedad intelectual del sitio", p: ["El contenido de este sitio web (textos, diseño, logotipos y elementos gráficos) es propiedad de ScaleGrid Tech y no puede reproducirse sin autorización."] },
          { h: "Limitación de responsabilidad", p: ["Este sitio se proporciona \"tal cual\". ScaleGrid Tech no se hace responsable de daños derivados del uso del sitio o de la imposibilidad de acceder a él."] },
          { h: "Legislación aplicable", p: ["Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Cualquier controversia se someterá a los tribunales competentes de la Ciudad de México."] },
        ],
        en: [
          { h: null, p: ["These Terms & Conditions govern the use of the ScaleGrid Tech website and the contracting of its services. By using this site, you accept these terms."] },
          { h: "Services", p: ["ScaleGrid Tech offers corporate web development, MVP development and technical consulting services. The specific scope of each project is defined in an individual proposal or contract."] },
          { h: "Code ownership", p: ["Unless otherwise agreed in writing, upon completion and payment of a project we deliver to the client ownership of the source code, technical documentation and the corresponding infrastructure access."] },
          { h: "Website intellectual property", p: ["The content of this website (text, design, logos and graphic elements) is the property of ScaleGrid Tech and may not be reproduced without authorization."] },
          { h: "Limitation of liability", p: ["This site is provided \"as is\". ScaleGrid Tech is not liable for damages arising from the use of, or inability to access, the site."] },
          { h: "Governing law", p: ["These terms are governed by the laws of Mexico. Any dispute shall be submitted to the competent courts of Mexico City."] },
        ],
      }}
    />
  );
}
