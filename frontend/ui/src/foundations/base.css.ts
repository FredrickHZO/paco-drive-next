import { globalStyle } from "@vanilla-extract/css";
import { vars } from "./theme.css";
import { type } from "./type.css";

globalStyle("*, *::before, *::after", {
  boxSizing: "border-box",
});

globalStyle("html", {
  WebkitTextSizeAdjust: "100%",
});

globalStyle("body", {
  ...type.body01,
  margin: 0,
  background: vars.color.background,
  color: vars.color.text.primary,
  WebkitFontSmoothing: "antialiased",
});

globalStyle("h1, h2, h3, h4, h5, h6, p", {
  margin: 0,
});

globalStyle("button, input, select, textarea", {
  font: "inherit",
  letterSpacing: "inherit",
  color: "inherit",
});

globalStyle("a", {
  color: vars.color.accent.link,
});
