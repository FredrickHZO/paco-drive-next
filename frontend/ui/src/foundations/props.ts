import type { FocusEvent, ReactNode } from "react";
import type { Responsive } from "./breakpoints";

// The props every component shares.

/**
 * A label's text: plain text and numbers, and the mix JSX makes of `Invite {n}`. Never elements: a label stays a
 * label.
 */
export type LabelText = string | number | (string | number)[];

const isTextPart = (part: unknown) => typeof part === "string" || typeof part === "number";

// What React draws nothing for, such as the false of `{isNew && "new"}`.
const isEmptyPart = (part: unknown) => part === null || part === undefined || typeof part === "boolean";

/**
 * The plain text of running text when it is only text and numbers (`{n} books`, nested lists and conditional parts
 * included), undefined when it holds elements.
 */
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

/**
 * The plain text of a label, for whatever needs it as one string (typing a letter to jump to an item, a tooltip). A
 * label is only text and numbers, so it always has one.
 */
export const plainText = (text: LabelText) => textOf(text) ?? "";

/**
 * data-* attributes, for tests and analytics; a component forwards them to the element its ref reaches, or to the
 * row a person presses where that element is hidden (the public API conventions say which).
 */
export interface DataAttributes {
  [key: `data-${string}`]: string | number | undefined;
}

/** What a control sits on: a light surface, or a dark one such as the header's bar or a toast. */
export type Surface = "light" | "dark";

/** A field's errors: one message, or one per line; "" and [] are none. */
export type FieldErrors = string | string[];

/**
 * How a text that may not fit shows: `true`, on one line cut with an ellipsis, the whole text in the library's tooltip
 * while it is cut; `false`, wrapping. At every width or per breakpoint from sm up, such as `{ sm: true, md: false }`.
 * Breakpoints are the window's, as everywhere in the library. Cut, a text holds inline content only: a block inside
 * it, such as a paragraph, is clipped with no ellipsis, and the tooltip shows the words without their styles.
 *
 * Cut by default, being one line tall: tags, chips, side navigation items and link tiles. A select's value and
 * placeholder are always cut, as an input's value. Everything else wraps by default: text, headings, buttons, field
 * labels and help, menu items, dialog and page titles, notifications, toasts, empty states, status pages, settings
 * rows, the save bar. A field's errors always wrap.
 *
 * The tooltip opens on hover and keyboard focus; on touch screens a tap opens it, except on a text inside a control,
 * where the tap is the control's. A text inside a control that must be read whole on phones should wrap there.
 */
export type Truncation = Responsive<boolean>;

/** What every control that can sit in a form takes, so a new field cannot drift from its neighbours. */
export interface FieldProps {
  label?: string;
  /** Under the field, in place of the errors while there are none. */
  helpText?: string;
  /** The field is in error while there is at least one message. */
  errors?: FieldErrors;
  /** Off by default. */
  isRequired?: boolean;
  /**
   * How the product marks its required fields, whatever this one's state: whether they show the asterisk. So a field
   * whose requirement changes shows the right mark by itself. On by default.
   */
  hasAsterisk?: boolean;
  /** What the product shows beside the label of a field that is not required, such as "(optional)"; none by default. */
  optionalText?: string;
  /** Off by default. */
  isDisabled?: boolean;
  /**
   * Wrap or cut, as Truncation says. Wrapping by default, for the label, the help and the options' names.
   */
  isTruncated?: Truncation;
  name?: string;
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: FocusEvent) => void;
}

/** A field's errors as the lines to show. */
export const errorLines = (errors: FieldErrors | undefined) => {
  if (errors === undefined || errors === "") {
    return [];
  }
  if (typeof errors === "string") {
    return [errors];
  }
  return errors;
};

/** The one rule for a field's error state: it has at least one message. */
export const isInError = (errors: FieldErrors | undefined) => errorLines(errors).length > 0;

/**
 * A choice among options, as React Aria holds it: by value. undefined leaves the control on its own, null is no
 * choice; a value that is not among the options counts as no choice, so what shows is what a form sends.
 */
export const choiceKey = (choice: { value: string } | null | undefined, options: { value: string }[]) => {
  if (choice === undefined) {
    return undefined;
  }
  const isOffered = choice !== null && options.some((option) => option.value === choice.value);
  return isOffered ? choice.value : null;
};

/** Several choices, as React Aria holds them: by value, leaving out those that are not among the options. */
export const choiceKeys = (choices: { value: string }[] | undefined, options: { value: string }[]) => {
  if (choices === undefined) {
    return undefined;
  }
  const values = choices.map((choice) => choice.value);
  return values.filter((value) => options.some((option) => option.value === value));
};
