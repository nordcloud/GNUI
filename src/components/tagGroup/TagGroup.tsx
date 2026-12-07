import * as React from "react";
import styled from "styled-components";
import theme from "../../theme";
import { ExtendedTooltip } from "../extendedTooltip";
import { Tag } from "../tag";

export type TagGroupProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  children: React.ReactNode;
  /** Maximum number of tags to display before collapsing into +N badge (default: 3). */
  maxCount?: number;
  /** Optional custom gap between tags. */
  gap?: string;
  /** Keeps all tags on one line. Use in table cells to keep row heights equal. */
  nowrap?: boolean;
  /** Custom z-index of the tooltip with the hidden tags. */
  tooltipZIndex?: number;
};

const GroupContainer = styled.div<{ $gap: string; $nowrap: boolean }>`
  display: inline-flex;
  flex-wrap: ${({ $nowrap }) => ($nowrap ? "nowrap" : "wrap")};
  align-items: center;
  /* Avoids the empty baseline gap under an inline-level box. */
  vertical-align: top;
  gap: ${({ $gap }) => $gap};
  max-width: 100%;

  /* Tag text is never cut or wrapped, so tags must not shrink. */
  > * {
    flex-shrink: 0;
  }

  .tag-text {
    white-space: nowrap;
  }
`;

/* The tooltip text is white. Tags without a color inherit it, so reset it. */
const OverflowList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-height: 15rem;
  overflow-y: auto;
  color: ${theme.color.text.text01};

  /* Tag text is never cut or wrapped, so tags must not shrink. */
  > * {
    flex-shrink: 0;
  }

  .tag-text {
    white-space: nowrap;
  }
`;

/**
 * Shows up to `maxCount` tags. The rest are collapsed into a `+N` tag whose
 * tooltip lists them. Tag text is never truncated.
 */
export function TagGroup({
  children,
  maxCount = 3,
  gap = theme.spacing.spacing01,
  nowrap = false,
  tooltipZIndex,
  ...rest
}: TagGroupProps) {
  const childArray = React.useMemo(() => {
    return React.Children.toArray(children).filter(Boolean);
  }, [children]);

  const totalCount = childArray.length;
  const limit = Number.isFinite(maxCount)
    ? Math.max(0, Math.floor(maxCount))
    : 0;

  if (totalCount <= limit) {
    return (
      <GroupContainer $gap={gap} $nowrap={nowrap} {...rest}>
        {childArray}
      </GroupContainer>
    );
  }

  const visibleTags = childArray.slice(0, limit);
  const hiddenTags = childArray.slice(limit);
  const overflowCount = hiddenTags.length;

  return (
    <GroupContainer $gap={gap} $nowrap={nowrap} {...rest}>
      {visibleTags}
      <ExtendedTooltip
        caption={<OverflowList>{hiddenTags}</OverflowList>}
        position="start"
        zIndex={tooltipZIndex}
      >
        <div
          role="button"
          tabIndex={0}
          aria-label={`${overflowCount} more ${
            overflowCount === 1 ? "tag" : "tags"
          }`}
        >
          <Tag text={`+${overflowCount}`} />
        </div>
      </ExtendedTooltip>
    </GroupContainer>
  );
}
