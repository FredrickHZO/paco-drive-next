import { type PointerEvent, useEffect, useRef } from "react";
import { mergeProps, useFocusRing, useFocusWithin, useTooltipTrigger } from "react-aria";
import { Tooltip as AriaTooltip, Provider, TooltipContext, TooltipTriggerStateContext } from "react-aria-components";
import { useTooltipTriggerState } from "react-stately";
import * as styles from "./Tooltip.css";
import type { TooltipProps } from "./Tooltip.props";

// The gap between the control and the tooltip, in px: space 03. React Aria takes numbers, not tokens.
const OFFSET = 8;
// Quick enough to feel immediate, slow enough not to flash when the pointer only passes over.
const OPEN_DELAY_MS = 100;
const CLOSE_DELAY_MS = 0;
// What a tap already means something on: there the tap is the control's, and the tooltip needs hover or focus:
// a control around the text, or one beside it, such as a notification's link.
const CONTROLS = [
  "a",
  "button",
  "label",
  "[role=button]",
  "[role=link]",
  "[role=option]",
  "[role=menuitem]",
  "[role=radio]",
  "[role=row]",
].join(", ");

/**
 * React Aria's TooltipTrigger, with the trigger moved onto a wrapper around the control: the control's pointer and
 * focus events reach it, so it works for any control, a button or a radio segment alike.
 */
export const Tooltip = ({
  label,
  isDisabled = false,
  isFilling = false,
  opensOnTap = false,
  children,
}: TooltipProps) => {
  const triggerOptions = { delay: OPEN_DELAY_MS, closeDelay: CLOSE_DELAY_MS, isDisabled };

  const triggerRef = useRef<HTMLSpanElement>(null);
  const state = useTooltipTriggerState(triggerOptions);
  const { triggerProps, tooltipProps } = useTooltipTrigger(triggerOptions, state, triggerRef);

  // Focus lands on the control inside the wrapper, not on the wrapper itself: watch focus anywhere within it, and open
  // only for keyboard focus, as React Aria tells it. Focus coming back after a menu closed from a click is not. Only
  // the wrapper that holds the focus draws again.
  const { isFocusVisible, focusProps } = useFocusRing({ within: true });
  // React Aria's state is a new object on every draw: read through a ref, so only focus arriving opens it.
  const stateRef = useRef(state);
  stateRef.current = state;
  useEffect(() => {
    if (isFocusVisible && !isDisabled) {
      stateRef.current.open(true);
    }
  }, [isFocusVisible, isDisabled]);

  const closeOnBlur = () => {
    state.close(true);
  };

  const { focusWithinProps } = useFocusWithin({
    isDisabled,
    onBlurWithin: closeOnBlur,
  });
  // Whether it was open when the tap began: React Aria closes it on the press, and the tap then only closes it.
  const wasOpen = useRef(false);
  const noteOpen = () => {
    wasOpen.current = state.isOpen;
  };

  // A touch screen has no hover: a tap opens it, unless the tap is a control's.
  const openOnTap = (event: PointerEvent) => {
    if (!opensOnTap || isDisabled || event.pointerType !== "touch" || wasOpen.current) {
      return;
    }
    if (event.target instanceof Element && event.target.closest(CONTROLS) !== null) {
      return;
    }
    state.open(true);
  };

  // Open from a tap, it closes on the next tap anywhere else.
  const isTapOpen = opensOnTap && state.isOpen;
  useEffect(() => {
    if (!isTapOpen) {
      return;
    }
    const closeOnTapElsewhere = (event: globalThis.PointerEvent) => {
      if (event.target instanceof Node && triggerRef.current?.contains(event.target)) {
        return;
      }
      state.close(true);
    };
    // Capturing, since React Aria's controls stop the press from going further.
    document.addEventListener("pointerdown", closeOnTapElsewhere, true);
    return () => {
      document.removeEventListener("pointerdown", closeOnTapElsewhere, true);
    };
  }, [isTapOpen, state]);

  const wrapperProps = mergeProps(triggerProps, focusWithinProps, focusProps, {
    onPointerDownCapture: noteOpen,
    onPointerUp: openOnTap,
  });
  const tooltipContext = { ...tooltipProps, triggerRef };

  return (
    <Provider
      values={[
        [TooltipTriggerStateContext, state],
        [TooltipContext, tooltipContext],
      ]}
    >
      <span
        {...wrapperProps}
        ref={triggerRef}
        className={styles.trigger({ isFilling })}
      >
        {children}
      </span>

      <AriaTooltip
        className={styles.root}
        placement="bottom"
        offset={OFFSET}
      >
        {label}
      </AriaTooltip>
    </Provider>
  );
};
