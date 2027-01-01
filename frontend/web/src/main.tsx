import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FramePage } from "./dev/pages/frame/FramePage";
import { GalleryPage } from "./dev/pages/gallery/GalleryPage";

const ROOT_ELEMENT_ID = "root";
const FRAME_PATH = "/frame";

const rootElement = document.getElementById(ROOT_ELEMENT_ID);
if (rootElement === null) {
  throw new Error(`Missing #${ROOT_ELEMENT_ID} in index.html`);
}

// shortcut: the gallery, and the frame on its own page, are the whole app until the routes arrive (plan step 25).
const page = window.location.pathname === FRAME_PATH ? <FramePage /> : <GalleryPage />;

createRoot(rootElement).render(
  <StrictMode>
    {page}
  </StrictMode>,
);
