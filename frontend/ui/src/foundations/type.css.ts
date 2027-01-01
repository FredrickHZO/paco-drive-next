import { vars } from "./theme.css";

// The type scale of DESIGN.md: one piece per level, with every property, so none is ever paired by hand. Library
// styles spread one (`...type.bodyCompact01`); pages use Heading and Text instead.

/** The weights loaded in index.ts; components use them for emphasis inside a text, such as a chosen item. */
export const weight = {
  light: 300,
  regular: 400,
  semibold: 600,
};

const NO_TRACKING = "0";
const BODY_TRACKING = "0.16px";
const LABEL_TRACKING = "0.32px";

export const type = {
  heading07: {
    fontFamily: vars.font.sans,
    fontSize: "54px",
    fontWeight: weight.light,
    lineHeight: "64px",
    letterSpacing: NO_TRACKING,
  },
  heading06: {
    fontFamily: vars.font.sans,
    fontSize: "42px",
    fontWeight: weight.light,
    lineHeight: "50px",
    letterSpacing: NO_TRACKING,
  },
  heading05: {
    fontFamily: vars.font.sans,
    fontSize: "32px",
    fontWeight: weight.regular,
    lineHeight: "40px",
    letterSpacing: NO_TRACKING,
  },
  heading04: {
    fontFamily: vars.font.sans,
    fontSize: "28px",
    fontWeight: weight.regular,
    lineHeight: "36px",
    letterSpacing: NO_TRACKING,
  },
  heading03: {
    fontFamily: vars.font.sans,
    fontSize: "20px",
    fontWeight: weight.regular,
    lineHeight: "28px",
    letterSpacing: NO_TRACKING,
  },
  headingCompact02: {
    fontFamily: vars.font.sans,
    fontSize: "16px",
    fontWeight: weight.semibold,
    lineHeight: "22px",
    letterSpacing: NO_TRACKING,
  },
  headingCompact01: {
    fontFamily: vars.font.sans,
    fontSize: "14px",
    fontWeight: weight.semibold,
    lineHeight: "18px",
    letterSpacing: BODY_TRACKING,
  },
  body02: {
    fontFamily: vars.font.sans,
    fontSize: "16px",
    fontWeight: weight.regular,
    lineHeight: "24px",
    letterSpacing: NO_TRACKING,
  },
  body01: {
    fontFamily: vars.font.sans,
    fontSize: "14px",
    fontWeight: weight.regular,
    lineHeight: "20px",
    letterSpacing: BODY_TRACKING,
  },
  bodyCompact01: {
    fontFamily: vars.font.sans,
    fontSize: "14px",
    fontWeight: weight.regular,
    lineHeight: "18px",
    letterSpacing: BODY_TRACKING,
  },
  label01: {
    fontFamily: vars.font.sans,
    fontSize: "12px",
    fontWeight: weight.regular,
    lineHeight: "16px",
    letterSpacing: LABEL_TRACKING,
  },
  code02: {
    fontFamily: vars.font.mono,
    fontSize: "14px",
    fontWeight: weight.regular,
    lineHeight: "20px",
    letterSpacing: LABEL_TRACKING,
  },
};
