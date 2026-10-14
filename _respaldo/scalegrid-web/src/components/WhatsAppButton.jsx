import { useLang } from "../context/LanguageContext.jsx";

// Floating WhatsApp button. The number and prefilled message are configured
// via env; if no number is set the button is hidden.
export default function WhatsAppButton() {
  const { T, lang } = useLang();
  const raw = import.meta.env.VITE_WHATSAPP_NUMBER || "";
  const number = raw.replace(/[^\d]/g, "");
  if (!number) return null;

  const msg = encodeURIComponent(
    lang === "en"
      ? "Hi ScaleGrid Tech, I'd like to talk about a project."
      : "Hola ScaleGrid Tech, me gustaría hablar sobre un proyecto."
  );
  const href = `https://wa.me/${number}?text=${msg}`;

  return (
    <a
      className="wa-fab"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={T("wa_aria")}
    >
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M16.02 3.2c-7.06 0-12.8 5.73-12.8 12.8 0 2.26.6 4.46 1.72 6.4L3.2 28.8l6.56-1.72a12.77 12.77 0 0 0 6.26 1.6h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05a12.7 12.7 0 0 0-9.06-3.63zm0 23.3h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4.02 1.05 1.07-3.92-.25-.4a10.56 10.56 0 0 1-1.62-5.62c0-5.86 4.77-10.63 10.63-10.63 2.84 0 5.5 1.11 7.51 3.12a10.56 10.56 0 0 1 3.11 7.52c0 5.86-4.77 10.63-10.63 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.62-.52-.53-.71-.54l-.6-.01c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63s1.13 3.05 1.29 3.26c.16.21 2.23 3.4 5.4 4.77.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.16-1.52.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"/>
      </svg>
    </a>
  );
}
