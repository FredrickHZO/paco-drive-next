// The public entry of @paco/ui. Importing it once loads the fonts, the tokens and the base styles.
// The weights of WEIGHT in foundations/type.css.ts.
import "@fontsource/ibm-plex-sans/300.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";

import "./foundations/theme.css";
import "./foundations/base.css";

export { AccentEnum } from "./foundations/accent.enums";
export { breakpoint, media } from "./foundations/breakpoints";
export { ACCENTS, DEFAULT_ACCENT } from "./foundations/accents";
export { SpaceEnum } from "./foundations/space.enums";
export { vars } from "./foundations/theme.css";

export { Stack } from "./layout/stack/Stack";
export type { StackProps } from "./layout/stack/Stack.props";

export { Button } from "./components/button/Button";
export { ButtonKindEnum, ButtonSizeEnum } from "./components/button/Button.enums";
export type { ButtonProps } from "./components/button/Button.props";

export { Heading } from "./components/heading/Heading";
export { HeadingLevelEnum, HeadingSizeEnum } from "./components/heading/Heading.enums";
export type { HeadingProps } from "./components/heading/Heading.props";

export { Icon } from "./components/icon/Icon";
export { IconNameEnum, IconSizeEnum } from "./components/icon/Icon.enums";
export type { IconProps } from "./components/icon/Icon.props";

export { Spinner } from "./components/spinner/Spinner";

export { Text } from "./components/text/Text";
export { TextColourEnum, TextElementEnum, TextSizeEnum } from "./components/text/Text.enums";
export type { TextProps } from "./components/text/Text.props";
