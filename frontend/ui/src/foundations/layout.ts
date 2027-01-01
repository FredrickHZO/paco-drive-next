/**
 * The element a layout renders as: a plain box, a landmark of the page, a list, or a list item that lays out its own
 * content (a row of a list). Shared by Stack and Grid.
 */
export type LayoutElement =
  | "div"
  | "section"
  | "article"
  | "aside"
  | "header"
  | "footer"
  | "nav"
  | "main"
  | "ul"
  | "ol"
  | "li";

/**
 * The element one child of a layout renders as: a plain box, a landmark of the page (a side column as "aside"), or
 * "li" inside a layout rendered as "ul" or "ol".
 */
export type LayoutItemElement = "div" | "section" | "article" | "aside" | "header" | "footer" | "nav" | "main" | "li";

/** The elements a layout renders as a list. */
export const isListElement = (element: LayoutElement) => element === "ul" || element === "ol";
