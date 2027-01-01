import type { Ref } from "react";
import type { DataAttributes, LabelText, Truncation } from "../../foundations/props";

/**
 * Where the changes stand: not saved yet; being saved (Save waits, Discard is off); saved (on the success tint,
 * both off); not saved for a reason (on the error tint, Save still there).
 */
export type SaveBarStatus = "unsaved" | "saving" | "saved" | "error";

export interface SaveBarProps extends DataAttributes {
  status: SaveBarStatus;
  /**
   * What the bar says, such as what changed, "Saving…", "Changes saved" (the bar adds the check) or the reason it
   * could not save.
   */
  message: LabelText;
  /** Wrap or cut, as Truncation says. Wrapping by default. */
  isTruncated?: Truncation;
  discardLabel: string;
  saveLabel: string;
  onDiscard: () => void;
  onSave: () => void;
  /**
   * Called 2.5 seconds after the status turns "saved", for the app to hide the bar; it starts again if the status
   * leaves "saved" and comes back.
   */
  onSavedDone: () => void;
  ref?: Ref<HTMLDivElement>;
}
