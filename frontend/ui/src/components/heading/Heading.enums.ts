// The heading's place in the page structure, the one screen readers follow.
export enum HeadingLevelEnum {
  H1 = "h1",
  H2 = "h2",
  H3 = "h3",
  H4 = "h4",
  H5 = "h5",
  H6 = "h6",
}

// How the heading looks, independent of its level.
export enum HeadingSizeEnum {
  Display = "display",
  PageTitle = "page-title",
  // Status pages on wide screens; never a default.
  LargeTitle = "large-title",
  Section = "section",
  Subsection = "subsection",
}
