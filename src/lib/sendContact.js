import { WEB3FORMS_ACCESS_KEY } from "../config";

// Envía una solicitud de contacto o cotización por correo con Web3Forms.
export async function sendContact({ name, company, email, service, when, message, quote }) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: quote
        ? `Nueva cotización: ${service} (${quote.summaryRange}) — ${name}`
        : `Nueva solicitud: ${service} — ${name}`,
      from_name: quote ? "ScaleGrid Tech · Cotizador 3D" : "ScaleGrid Tech · Landing",
      replyto: email,
      name,
      email,
      empresa: company || "—",
      servicio: service,
      lanzamiento: when,
      message,
      ...(quote
        ? {
            inversion_unica: quote.oneTimeRange,
            plan_mensual: quote.monthlyRange,
            cotizacion_json: quote.rawJson,
          }
        : {}),
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
}
