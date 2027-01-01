import type { Ref } from "react";
import type { DataAttributes } from "../../foundations/props";

/** The icons of the design system. */
export type IconName =
  | "archive"
  | "arrow-down"
  | "arrow-up"
  | "audio"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "chevron-up"
  | "close"
  | "copy"
  | "download"
  | "eye"
  | "eye-off"
  | "file"
  | "filter"
  | "folder"
  | "grid"
  | "home"
  | "image"
  | "info"
  | "link"
  | "list"
  | "lock"
  | "menu"
  | "minus"
  | "more"
  | "move"
  | "new-folder"
  | "offline"
  | "pause"
  | "play"
  | "plus"
  | "rename"
  | "retry"
  | "search"
  | "settings"
  | "sign-out"
  | "sort"
  | "transfer"
  | "trash"
  | "upload"
  | "user"
  | "video"
  | "warning";

/** The four sizes of DESIGN.md › Icons; their values are vars.size.icon. */
export type IconSize = "sm" | "md" | "lg" | "xl";

export interface IconProps extends DataAttributes {
  name: IconName;
  /** "sm" by default. */
  size?: IconSize;
  ref?: Ref<SVGSVGElement>;
}
