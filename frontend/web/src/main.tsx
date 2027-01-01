import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { FramePage } from "./dev/pages/frame/FramePage";
import { GalleryPage } from "./dev/pages/gallery/GalleryPage";
import { SettingsPage } from "./dev/pages/settings/SettingsPage";
import { StatusDemoPage } from "./dev/pages/status-demo/StatusDemoPage";

const ROOT_ELEMENT_ID = "root";
const FRAME_PATH = "/frame";
const SETTINGS_PATH = "/settings";
const STATUS_PATH = "/status";

const rootElement = document.getElementById(ROOT_ELEMENT_ID);
if (rootElement === null) {
  throw new Error(`Missing #${ROOT_ELEMENT_ID} in index.html`);
}

// shortcut: the gallery, and the frame on its own page, are the whole app until the routes arrive (plan step 25).
const pages: Record<string, () => React.JSX.Element> = {
  [FRAME_PATH]: FramePage,
  [SETTINGS_PATH]: SettingsPage,
  [STATUS_PATH]: StatusDemoPage,
};
const Page = pages[window.location.pathname] ?? GalleryPage;
const page = <Page />;

createRoot(rootElement).render(
  <StrictMode>
    {page}
  </StrictMode>,
);
