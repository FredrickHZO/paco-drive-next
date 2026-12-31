// The public entry of @paco/ui. Importing it once loads the fonts, the tokens and the base styles.
// The weights of `weight` in foundations/type.css.ts.
import "@fontsource/ibm-plex-sans/300.css";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";

import "./foundations/theme.css";
import "./foundations/base.css";

export { breakpoint, media } from "./foundations/breakpoints";
export { ACCENT_ATTRIBUTE, ACCENT_SWATCHES, DEFAULT_ACCENT } from "./foundations/accent";
export type { Accent, AccentSwatch } from "./foundations/accent";
export type { Color } from "./foundations/color";
export type { DataAttributes, LabelText } from "./foundations/props";
export type { Space } from "./foundations/space";
export { vars } from "./foundations/theme.css";

export { Stack } from "./layout/stack/Stack";
export type { StackAlign, StackDirection, StackElement, StackJustify, StackProps } from "./layout/stack/Stack.props";
export type { StackItemElement, StackItemProps } from "./layout/stack/StackItem.props";

export { Button } from "./components/button/Button";
export { ButtonKindEnum, ButtonSizeEnum } from "./components/button/Button.enums";
export type { ButtonProps } from "./components/button/Button.props";

export { Checkbox } from "./components/checkbox/Checkbox";
export type { CheckboxProps } from "./components/checkbox/Checkbox.props";

export { CheckboxGroup } from "./components/checkbox-group/CheckboxGroup";
export type { CheckboxGroupProps } from "./components/checkbox-group/CheckboxGroup.props";

export { Chip } from "./components/chip/Chip";
export type { ChipProps } from "./components/chip/Chip.props";

export { ChipGroup } from "./components/chip-group/ChipGroup";
export type { ChipGroupItem, ChipGroupProps } from "./components/chip-group/ChipGroup.props";

export { Multiselect } from "./components/multiselect/Multiselect";
export type { MultiselectProps } from "./components/multiselect/Multiselect.props";

export { NumberField } from "./components/number-field/NumberField";
export type { NumberFieldProps } from "./components/number-field/NumberField.props";

export { SegmentedControl } from "./components/segmented-control/SegmentedControl";
export type { SegmentedControlProps, SegmentedOption } from "./components/segmented-control/SegmentedControl.props";

export { SwatchPicker } from "./components/swatch-picker/SwatchPicker";
export type { SwatchOption, SwatchPickerProps } from "./components/swatch-picker/SwatchPicker.props";

export { Select } from "./components/select/Select";
export type { SelectProps } from "./components/select/Select.props";
export type { ListOption } from "./components/internal/list-box/ListBox.props";
export type { FieldMarking } from "./components/internal/field-label/FieldLabel.props";

export { Switch } from "./components/switch/Switch";
export type { SwitchProps } from "./components/switch/Switch.props";

export { TextField } from "./components/text-field/TextField";
export { TextFieldTypeEnum } from "./components/text-field/TextField.enums";
export type { TextFieldProps } from "./components/text-field/TextField.props";

export { Dialog } from "./patterns/dialog/Dialog";
export { DialogSizeEnum } from "./patterns/dialog/Dialog.enums";
export type { DialogProps } from "./patterns/dialog/Dialog.props";
export type { DialogActionsProps } from "./patterns/dialog/DialogActions.props";
export type { DialogBodyProps } from "./patterns/dialog/DialogBody.props";
export type { DialogHeaderProps } from "./patterns/dialog/DialogHeader.props";

export { Menu } from "./patterns/menu/Menu";
export type { MenuProps } from "./patterns/menu/Menu.props";
export type { MenuItemProps } from "./patterns/menu/MenuItem.props";

export { Heading } from "./primitives/heading/Heading";
export type { HeadingLevel, HeadingProps, HeadingSize } from "./primitives/heading/Heading.props";

export { Icon } from "./primitives/icon/Icon";
export type { IconName, IconProps, IconSize } from "./primitives/icon/Icon.props";

export { Spinner } from "./primitives/spinner/Spinner";
export type { SpinnerProps } from "./primitives/spinner/Spinner.props";

export { Tag } from "./primitives/tag/Tag";
export type { TagProps } from "./primitives/tag/Tag.props";

export { Text } from "./primitives/text/Text";
export type { TextElement, TextProps, TextSize, TextTone } from "./primitives/text/Text.props";
