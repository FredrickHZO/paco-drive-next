import { vars } from "@paco/ui";
import { style, styleVariants } from "@vanilla-extract/css";

type TokenTree = { [key: string]: string | TokenTree };

// Wide enough for the longest token name on two lines.
const SWATCH_MIN_WIDTH = `calc(${vars.space["12"]} * 2)`;

// Every colour token under the name written in code ("text.primary"), with its CSS variable.
const byName = (tree: TokenTree, prefix: string) => {
  const colours: Record<string, string> = {};

  for (const [key, value] of Object.entries(tree)) {
    const name = prefix === "" ? key : `${prefix}.${key}`;
    if (typeof value === "string") {
      colours[name] = value;
    } else {
      Object.assign(colours, byName(value, name));
    }
  }
  return colours;
};

export const grid = style({
  display: "grid",
  gridTemplateColumns: `repeat(auto-fill, minmax(${SWATCH_MIN_WIDTH}, 1fr))`,
  gap: vars.space["05"],
});

export const swatch = style({
  height: vars.size.lg,
  border: `${vars.border.width} solid ${vars.color.borderSubtle01}`,
});

export const fill = styleVariants(byName(vars.color, ""), (colour) => [swatch, { background: colour }]);
