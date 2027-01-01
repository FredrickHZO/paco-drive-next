import { Heading, Stack } from "@paco/ui";
import { Buttons } from "../../components/gallery/buttons/Buttons";
import { Checkboxes } from "../../components/gallery/checkboxes/Checkboxes";
import { Chips } from "../../components/gallery/chips/Chips";
import { Dialogs } from "../../components/gallery/dialogs/Dialogs";
import { Colours } from "../../components/gallery/colours/Colours";
import { Menus } from "../../components/gallery/menus/Menus";
import { Grids } from "../../components/gallery/grids/Grids";
import { Icons } from "../../components/gallery/icons/Icons";
import { Notifications } from "../../components/gallery/notifications/Notifications";
import { NumberFields } from "../../components/gallery/number-fields/NumberFields";
import { ProgressBars } from "../../components/gallery/progress-bars/ProgressBars";
import { Segmented } from "../../components/gallery/segmented/Segmented";
import { Selects } from "../../components/gallery/selects/Selects";
import { Spacing } from "../../components/gallery/spacing/Spacing";
import { Spinners } from "../../components/gallery/spinners/Spinners";
import { Swatches } from "../../components/gallery/swatches/Swatches";
import { Switches } from "../../components/gallery/switches/Switches";
import { Tables } from "../../components/gallery/tables/Tables";
import { Tags } from "../../components/gallery/tags/Tags";
import { TextFields } from "../../components/gallery/text-fields/TextFields";
import { Toasts } from "../../components/gallery/toasts/Toasts";
import { Type } from "../../components/gallery/type/Type";
import * as styles from "./GalleryPage.css";

// Every component of @paco/ui and its states, for the owner to try. A development page, so its text is not translated.
export const GalleryPage = () => (
  <main className={styles.root}>
    <Stack gap={10}>
      <Heading level={1}>
        Gallery
      </Heading>

      <Colours />

      <Type />

      <Spacing />

      <Grids />

      <Icons />

      <Spinners />

      <ProgressBars />

      <Buttons />

      <TextFields />

      <NumberFields />

      <Checkboxes />

      <Switches />

      <Segmented />

      <Swatches />

      <Selects />

      <Tags />

      <Chips />

      <Dialogs />

      <Notifications />

      <Toasts />

      <Menus />

      <Tables />
    </Stack>
  </main>
);
