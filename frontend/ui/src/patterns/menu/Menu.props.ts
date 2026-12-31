import type { ReactNode } from "react";

export type MenuProps = {
  // The library's button that opens the menu, such as an icon-only ⋯.
  trigger: ReactNode;
  // Menu.Item and Menu.Separator.
  children: ReactNode;
};
