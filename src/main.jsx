import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./styles/styles.css";
import App from "./App.jsx";

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <App path={window.location.pathname} />
  </StrictMode>
);

// En producción el HTML viene prerenderizado y se hidrata; en dev #root llega vacío.
if (container.firstElementChild) hydrateRoot(container, app);
else createRoot(container).render(app);
