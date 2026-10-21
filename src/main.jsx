import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/styles.css";
import App from "./App.jsx";

const container = document.getElementById("root");
// data-route es la página que dibujó el prerender: hidratar con la misma ruta
// evita desajustes con URLs equivalentes (/x/index.html, mayúsculas…).
const app = (
  <StrictMode>
    <App path={container.dataset.route ?? window.location.pathname} />
  </StrictMode>
);

// En producción el HTML viene prerenderizado y se hidrata; en dev #root llega vacío.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
