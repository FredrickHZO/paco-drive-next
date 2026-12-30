import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GalleryPage } from "./dev/pages/gallery/GalleryPage";

const ROOT_ELEMENT_ID = "root";

const rootElement = document.getElementById(ROOT_ELEMENT_ID);
if (rootElement === null) {
  throw new Error(`Missing #${ROOT_ELEMENT_ID} in index.html`);
}

// shortcut: the gallery is the whole app until the routes arrive (plan step 25).
createRoot(rootElement).render(
  <StrictMode>
    <GalleryPage />
  </StrictMode>,
);
