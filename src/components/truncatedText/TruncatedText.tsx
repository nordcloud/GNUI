import * as React from "react";
import styled from "styled-components";
import { useTruncation } from "../../hooks/useTruncation";
import { ExtendedTooltip } from "../extendedTooltip";

export type TruncatedTextProps = {
  children: string;
  /** Custom tooltip z-index if needed */
  tooltipZIndex?: number;
  /** Optional custom position for tooltip */
  position?: "center" | "end" | "start";
  className?: string;
  /** Optional custom component/tag to render (e.g. "span", "div", "a") */
  as?: React.ElementType | keyof JSX.IntrinsicElements;
  /** Renders as an anchor link */
  href?: string;
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
};

const Box = styled.div`
  display: block;
  min-width: 0;
  max-width: 100%;

  > * {
    max-width: 100%;
    /* Avoids the empty baseline gap under the inline-block tooltip wrapper. */
    vertical-align: top;
  }
`;

const Line = styled.div`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

/**
 * Shows text on a single line and cuts it with an ellipsis.
 * Automatically displays an ExtendedTooltip only when the text is actually cut.
 */
export function TruncatedText({
  children,
  tooltipZIndex,
  position = "start",
  className,
  as,
  href,
  onClick,
}: TruncatedTextProps) {
  const { isTruncated, targetRef } = useTruncation({
    key: children,
  });

  const content = href ? (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  ) : (
    children
  );

  return (
    <Box className={className}>
      <ExtendedTooltip
        caption={isTruncated ? children : null}
        position={position}
        zIndex={tooltipZIndex}
      >
        <Line
          ref={targetRef}
          as={as}
          tabIndex={isTruncated && !href ? 0 : undefined}
        >
          {content}
        </Line>
      </ExtendedTooltip>
    </Box>
  );
}
