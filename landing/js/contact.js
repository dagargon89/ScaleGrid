// ScaleGrid Tech — formulario de contacto: guarda cada solicitud en Firestore.
// La config de Firebase es pública por diseño; la seguridad vive en firestore.rules.
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

// ── Configuración ────────────────────────────────────────────────────────────
const CONTACT_EMAIL = "hola@scalegrid.studio";
const firebaseConfig = {
  apiKey: "AIzaSyAJObDZFrccC_gQzlc0yoICauYYcw7h0uM",
  authDomain: "scalegrid-43603.firebaseapp.com",
  projectId: "scalegrid-43603",
  storageBucket: "scalegrid-43603.firebasestorage.app",
  messagingSenderId: "866577399745",
  appId: "1:866577399745:web:b2d477bbf748bea81d7940",
};

const db = getFirestore(initializeApp(firebaseConfig));

// ── Formulario ───────────────────────────────────────────────────────────────
const form = document.getElementById("contactForm");
const ok = document.getElementById("formOk");
const err = document.getElementById("formErr");
const errText = err.querySelector("span");
const submitBtn = form.querySelector("button[type=submit]");
const submitLabel = submitBtn.textContent;

const showError = (html) => {
  errText.innerHTML = html;
  err.style.display = "";
  ok.classList.remove("show");
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailOk || !message) {
    showError("Completa nombre, correo válido y mensaje.");
    return;
  }
  err.style.display = "none";

  // Honeypot: los bots llenan el campo oculto; fingimos éxito sin guardar nada.
  if (form.website.value) {
    form.reset();
    ok.classList.add("show");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "enviando…";
  try {
    await addDoc(collection(db, "contactos"), {
      name,
      company: form.company.value.trim(),
      email,
      service: form.service.value,
      when: form.when.value,
      message,
      createdAt: serverTimestamp(),
    });
    form.reset();
    ok.classList.add("show");
  } catch (error) {
    console.error("No se pudo enviar el formulario:", error);
    showError(`No pudimos enviar tu mensaje. Escríbenos a <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = submitLabel;
  }
});
