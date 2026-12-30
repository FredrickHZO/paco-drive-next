import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

const ROOT_ELEMENT_ID = "root";

const rootElement = document.getElementById(ROOT_ELEMENT_ID);
if (rootElement === null) {
  throw new Error(`Missing #${ROOT_ELEMENT_ID} in index.html`);
}

createRoot(rootElement).render(<StrictMode />);
