import * as React from "react";
import * as ReactDOM from "react-dom";
import styled, { css } from "styled-components";
import { useEvent, useViewportDimensions } from "../../hooks";
import theme from "../../theme";
import {
  DEFAULT_MARGIN,
  Display,
  getStyle,
  Margin,
  Placement,
  Position,
} from "../../utils/position";
import { useTooltipHover } from "../tooltip/hooks";

type Timeout = {
  showTimeout?: number;
  hideTimeout?: number;
};

type Status = "accent" | "danger" | "notification" | "success" | "warning";

export type ExtendedTooltipProps = React.HTMLAttributes<HTMLDivElement> &
  Timeout & {
    caption: React.ReactNode;
    children: React.ReactNode;
    placement?: Placement;
    position?: Position;
    margin?: Margin;
    status?: Status;
    zIndex?: number;
    display?: Display;
    adjustPositionToViewportSize?: boolean;
  };

export function ExtendedTooltip({
  caption,
  children,
  placement = "top",
  position = "center",
  status,
  showTimeout = 0,
  hideTimeout = 0,
  margin = DEFAULT_MARGIN,
  zIndex = theme.zindex.sticky,
  display,
  adjustPositionToViewportSize = false,
  ...rest
}: ExtendedTooltipProps) {
  const wrapperRef = React.useRef<HTMLDivElement>(null);
  const tooltipRef = React.useRef<HTMLDivElement>(null);
  const pointerDownRef = React.useRef(false);
  const pointerDownTimerRef = React.useRef(-1);

  const viewportDimensions = useViewportDimensions(
    adjustPositionToViewportSize
  );

  const { isHovered, updateIsHovered } = useTooltipHover();

  const [tooltipDimensions, setTooltipDimensions] =
    React.useState<DOMRect | null>(null);
  const [wrapperDimensions, setWrapperDimensions] =
    React.useState<DOMRect | null>(null);

  const handleScroll = React.useCallback(() => {
    updateIsHovered(false, 0);
  }, [updateIsHovered]);

  useEvent({ name: "scroll", handler: handleScroll });

  // The listener is attached for the whole lifetime of the component and reads
  // the open state from a ref, so it can't miss an Escape pressed right after
  // the tooltip appears (before a passive effect would re-attach the handler).
  const isHoveredRef = React.useRef(isHovered);
  isHoveredRef.current = isHovered;

  const handleKeyDown = (event?: Event) => {
    if (
      isHoveredRef.current &&
      event instanceof KeyboardEvent &&
      event.key === "Escape"
    ) {
      updateIsHovered(false, 0);
    }
  };

  // Esc dismisses an open tooltip without moving focus.
  useEvent({ name: "keydown", handler: handleKeyDown });

  React.useEffect(() => {
    return () => {
      window.clearTimeout(pointerDownTimerRef.current);
    };
  }, []);

  const handlePointerDownCapture = () => {
    // Focus caused by a pointer is dispatched synchronously after pointerdown,
    // so the flag only needs to live until the end of the current task.
    pointerDownRef.current = true;
    window.clearTimeout(pointerDownTimerRef.current);
    pointerDownTimerRef.current = window.setTimeout(() => {
      pointerDownRef.current = false;
    }, 0);
  };

  const handleFocus = (event: React.FocusEvent<HTMLDivElement>) => {
    if (isKeyboardFocus(event.target, pointerDownRef.current)) {
      updateIsHovered(true, showTimeout);
    }
  };

  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget;

    // Focus moving between elements inside the wrapper keeps the tooltip open.
    if (
      nextFocused instanceof Node &&
      wrapperRef.current?.contains(nextFocused)
    ) {
      return;
    }

    updateIsHovered(false, hideTimeout);
  };

  React.useEffect(() => {
    if (
      isHovered &&
      tooltipRef.current instanceof HTMLDivElement &&
      wrapperRef.current instanceof HTMLDivElement
    ) {
      setTooltipDimensions(tooltipRef.current.getBoundingClientRect());
      setWrapperDimensions(wrapperRef.current.getBoundingClientRect());
    }
  }, [isHovered]);

  if (caption == null) {
    return <>{children}</>;
  }

  const positionStyle = {
    ...getStyle({
      wrapperDimensions,
      tooltipDimensions,
      viewportDimensions,
      placement,
      position,
      margin,
      adjustPositionToViewportSize,
    }),
    zIndex,
  };

  return (
    <TooltipWrapper
      ref={wrapperRef}
      display={display}
      onPointerEnter={() => updateIsHovered(true, showTimeout)}
      onPointerLeave={() => updateIsHovered(false, hideTimeout)}
      onPointerDownCapture={handlePointerDownCapture}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      <Tooltip
        isHovered={isHovered}
        caption={caption}
        tooltipRef={tooltipRef}
        status={status}
        positionStyle={positionStyle}
        role="tooltip"
        {...rest}
      />
      {children}
    </TooltipWrapper>
  );
}

function isKeyboardFocus(target: EventTarget, isPointerDown: boolean) {
  if (target instanceof Element) {
    try {
      return target.matches(":focus-visible");
    } catch {
      // `:focus-visible` is not supported (e.g. jsdom, old browsers),
      // fall back to checking whether the focus was caused by a pointer.
    }
  }

  return !isPointerDown;
}

type TooltipProps = React.HTMLAttributes<HTMLDivElement> & {
  caption: React.ReactNode;
  isHovered: boolean;
  tooltipRef: React.RefObject<HTMLDivElement>;
  positionStyle: { top?: number; left?: number; zIndex?: number };
  status?: Status;
};

function Tooltip({
  caption,
  isHovered,
  tooltipRef,
  status,
  positionStyle,
  style,
  ...rest
}: TooltipProps) {
  const { zIndex = theme.zindex.sticky } = positionStyle;
  return isHovered
    ? ReactDOM.createPortal(
        <StyledTooltip
          ref={tooltipRef}
          status={status}
          style={{ ...positionStyle, ...style }}
          zIndex={zIndex}
          {...rest}
        >
          {caption}
        </StyledTooltip>,
        document.body
      )
    : null;
}

type StyledTooltipProps = Pick<ExtendedTooltipProps, "status" | "zIndex">;

const StyledTooltip = styled.div<StyledTooltipProps>`
  position: fixed;
  min-width: 0;
  max-width: 16rem;
  font-size: ${theme.fontSizes.sm};
  line-height: 1rem;
  padding: ${theme.spacing.spacing02};
  background-color: ${theme.color.background.ui05};
  color: ${theme.color.text.text04};
  border-radius: ${theme.radius.md};
  z-index: ${({ zIndex }) => zIndex};
  opacity: 0;
  animation: 0.2s ease-in-out both fadeIn;

  ${({ status }) => status && getColor(status)}

  @keyframes fadeIn {
    to {
      opacity: 1;
    }
  }
`;

export type TooltipWrapperProps = {
  display?: Display;
};

const TooltipWrapper = styled.div<TooltipWrapperProps>`
  display: ${({ display }) => (display ? display : "inline-block")};
`;

function getColor(status: Status) {
  return css`
    background-color: ${changeStatus(status)};
    color: ${theme.color.text.text04};
    &:after {
      border-top-color: ${changeStatus(status)};
    }
  `;
}

const changeStatus = (status?: Status) => {
  switch (status) {
    case "danger":
      return theme.color.interactive.error;
    case "warning":
      return theme.color.interactive.warning;
    case "success":
      return theme.color.interactive.success;
    case "notification":
      return theme.color.interactive.info;
    case "accent":
      return theme.color.interactive.accent;
    default:
      return theme.color.interactive.primary;
  }
};
