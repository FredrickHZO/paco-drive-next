// The props every component shares.

// A label's text: plain text and numbers, and the mix JSX makes of `Invite {n}`. Never elements: a label stays a
// label.
export type LabelText = string | number | (string | number)[];

// The plain text of a label, for whatever needs it as one string (typing a letter to jump to an item, a tooltip).
export const plainText = (text: LabelText) => {
  if (Array.isArray(text)) {
    return text.join("");
  }
  return String(text);
};

// data-* attributes, for tests and analytics; a component forwards them to its outer element.
export type DataAttributes = {
  [key: `data-${string}`]: string | undefined;
};
