import * as React from "react";
import styled from "styled-components";
import theme from "../../theme";
import { Box } from "../box";
import { Button } from "../button";
import { ExtendedPopover } from "../extendedPopover";
import { tagBaseStyles, tagTextSpacing } from "../tag/tagStyles";

export type TagGroupProps = Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "children"
> & {
  children: React.ReactNode;
  /** Maximum number of tags to display before collapsing into +N badge (default: 3). */
  maxCount?: number;
  /** Optional additional gap between tags. */
  gap?: string;
  /** Keeps all tags on one line. Use in table cells to keep row heights equal. */
  nowrap?: boolean;
  /** Custom z-index of the popover with the hidden tags. */
  popoverZIndex?: number;
};

const GroupContainer = styled.div<{ $gap: string; $nowrap: boolean }>`
  display: inline-flex;
  flex-wrap: ${({ $nowrap }) => ($nowrap ? "nowrap" : "wrap")};
  align-items: center;
  /* Avoids the empty baseline gap under an inline-level box. */
  vertical-align: top;
  gap: ${({ $gap }) => $gap};
  max-width: 100%;

  /* Tags in the group should not shrink. */
  > * {
    flex-shrink: 0;
  }

  .tag-text {
    white-space: nowrap;
  }
`;

const OverflowList = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-height: 15rem;
  overflow-y: auto;

  /* Long tag labels can wrap inside the bounded popover. */
  > * {
    flex-shrink: 1;
    min-width: 0;
    max-width: 100%;
  }

  .tag-text {
    min-width: 0;
    white-space: normal;
    overflow-wrap: anywhere;
  }
`;

const PopoverSurface = styled(Box)`
  max-width: min(20rem, calc(100vw - 2rem));
`;

const OverflowTrigger = styled(Button)`
  ${tagBaseStyles};

  span {
    padding: 0;
    ${tagTextSpacing};
  }

  &:focus-visible {
    outline: 2px solid ${theme.color.border.focus};
    outline-offset: 2px;
  }

  &[aria-expanded="true"] {
    background: ${theme.color.interactive.secondaryHover};
  }
`;

/**
 * Shows up to `maxCount` tags. The rest are collapsed into a `+N` tag whose
 * popover lists them. Tag text is never truncated.
 */
export function TagGroup({
  children,
  maxCount = 3,
  gap = "0",
  nowrap = false,
  popoverZIndex,
  ...rest
}: TagGroupProps) {
  const overflowListId = React.useId();
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
  const overflowListRef = React.useRef<HTMLDivElement>(null);
  const focusOverflowListOnOpenRef = React.useRef(false);

  React.useEffect(() => {
    if (isPopoverOpen && focusOverflowListOnOpenRef.current) {
      overflowListRef.current?.focus();
    }

    focusOverflowListOnOpenRef.current = false;
  }, [isPopoverOpen]);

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
      <ExtendedPopover
        adjustPositionToViewportSize
        placement="bottom"
        position="start"
        zIndex={popoverZIndex}
        trigger={
          <OverflowTrigger
            type="button"
            size="sm"
            severity="low"
            aria-expanded={isPopoverOpen}
            aria-controls={overflowListId}
            aria-label={`Show ${overflowCount} more ${
              overflowCount === 1 ? "tag" : "tags"
            }`}
            onClickCapture={(event: React.MouseEvent<HTMLButtonElement>) => {
              focusOverflowListOnOpenRef.current = event.detail === 0;
            }}
          >
            +{overflowCount}
          </OverflowTrigger>
        }
        content={
          <PopoverSurface
            innerSpacing="spacing03"
            shadow="shadow04"
            radius="md"
          >
            <OverflowList
              ref={overflowListRef}
              id={overflowListId}
              role="region"
              tabIndex={0}
              aria-label={`${overflowCount} additional ${
                overflowCount === 1 ? "tag" : "tags"
              }`}
            >
              {hiddenTags}
            </OverflowList>
          </PopoverSurface>
        }
        onOpenChange={setIsPopoverOpen}
      />
    </GroupContainer>
  );
}
