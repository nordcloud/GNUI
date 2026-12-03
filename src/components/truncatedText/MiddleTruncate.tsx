import * as React from "react";
import styled from "styled-components";
import { useTruncation } from "../../hooks/useTruncation";
import { ExtendedTooltip } from "../extendedTooltip";

export type MiddleTruncateProps = {
  children: string;
  /** Number of characters to preserve at start (default: 14) */
  prefixLength?: number;
  /** Number of characters to preserve at end (default: 10) */
  suffixLength?: number;
  tooltipZIndex?: number;
  position?: "center" | "end" | "start";
  className?: string;
  as?: React.ElementType | keyof JSX.IntrinsicElements;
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
 * Shortens a long string to `prefix...suffix`. The full string is shown in an
 * ExtendedTooltip whenever it was shortened or is cut by the container.
 * @deprecated Use `TruncatedText`. It cuts by container width and keeps one
 * truncation style. Will be removed in the next major release.
 */
export function MiddleTruncate({
  children,
  prefixLength = 14,
  suffixLength = 10,
  tooltipZIndex,
  position = "start",
  className,
  as,
  href,
  onClick,
}: MiddleTruncateProps) {
  const { isTruncated, targetRef } = useTruncation({
    deps: [children, prefixLength, suffixLength],
  });

  const formattedMiddleText = React.useMemo(() => {
    if (!children) {
      return "";
    }
    const minLength = prefixLength + suffixLength + 3;
    if (children.length <= minLength) {
      return children;
    }
    const start = children.slice(0, prefixLength);
    const end = children.slice(-suffixLength);
    return `${start}...${end}`;
  }, [children, prefixLength, suffixLength]);

  const hasCharacterMiddleCut = formattedMiddleText !== children;
  const shouldShowTooltip = isTruncated || hasCharacterMiddleCut;

  const content = href ? (
    <a href={href} onClick={onClick}>
      {formattedMiddleText}
    </a>
  ) : (
    formattedMiddleText
  );

  return (
    <Box className={className}>
      <ExtendedTooltip
        caption={shouldShowTooltip ? children : null}
        position={position}
        zIndex={tooltipZIndex}
      >
        <Line ref={targetRef} as={as}>
          {content}
        </Line>
      </ExtendedTooltip>
    </Box>
  );
}
