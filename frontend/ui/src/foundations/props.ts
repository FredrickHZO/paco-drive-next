import type { ReactNode } from "react";

// The props every component shares.

// A label's text: plain text and numbers, and the mix JSX makes of `Invite {n}`. Never elements: a label stays a
// label.
export type LabelText = string | number | (string | number)[];

const isTextPart = (part: unknown) => typeof part === "string" || typeof part === "number";

// What React draws nothing for, such as the false of `{isNew && "new"}`.
const isEmptyPart = (part: unknown) => part === null || part === undefined || typeof part === "boolean";

// The plain text of running text when it is only text and numbers (`{n} books`, nested lists and conditional parts
// included), undefined when it holds elements.
export const textOf = (node: ReactNode) => {
  if (isTextPart(node)) {
    return String(node);
  }
  if (!Array.isArray(node)) {
    return undefined;
  }
  const parts = node.flat(Number.POSITIVE_INFINITY);
  const shown = parts.filter((part) => !isEmptyPart(part));
  const isPlain = shown.every(isTextPart);
  if (!isPlain) {
    return undefined;
  }
  return shown.join("");
};

// The plain text of a label, for whatever needs it as one string (typing a letter to jump to an item, a tooltip). A
// label is only text and numbers, so it always has one.
export const plainText = (text: LabelText) => textOf(text) ?? "";

// data-* attributes, for tests and analytics; a component forwards them to the element its ref reaches.
export type DataAttributes = {
  [key: `data-${string}`]: string | undefined;
};
