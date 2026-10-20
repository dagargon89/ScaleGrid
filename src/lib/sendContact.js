import { WEB3FORMS_ACCESS_KEY } from "../config";

// Envía una solicitud de contacto por correo con Web3Forms.
export async function sendContact({ name, company, email, service, when, message }) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Nueva solicitud: ${service} — ${name}`,
      from_name: "ScaleGrid Tech · Landing",
      replyto: email,
      name,
      email,
      empresa: company || "—",
      servicio: service,
      lanzamiento: when,
      message,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || `HTTP ${res.status}`);
}
