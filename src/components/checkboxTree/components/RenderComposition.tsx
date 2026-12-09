import * as React from "react";
import theme from "../../../theme";
import { HeaderIcon as ToggleIcon } from "../../accordion";
import { Checkbox } from "../../checkbox";
import { FlexContainer } from "../../container";
import { SVGIcon } from "../../svgicon";
import * as Styled from "../styled";
import { Composition, RenderCompositionProps } from "../types";
import { getChildrenUids, getParentsUids } from "../utils";

export function RenderComposition({
  uid,
  label,
  children,
  isFirstElement,
  selectedList,
  setSelectedList,
  expandedList,
  setExpandedList,
  indeterminate,
  preferredSeparator,
  parent,
}: RenderCompositionProps): JSX.Element {
  const handleSelect = (treeItem: Composition) => {
    if (!selectedList.includes(treeItem.uid)) {
      const uids = [treeItem.uid, ...getChildrenUids(treeItem)];
      setSelectedList([...selectedList, ...uids]);
    } else {
      const uids = [
        treeItem.uid,
        ...getChildrenUids(treeItem),
        ...getParentsUids(treeItem.uid, preferredSeparator),
      ];
      setSelectedList(selectedList.filter((id) => !uids.includes(id)));
    }
  };

  const handleExpand = (clickedUid: string) => {
    if (expandedList.includes(clickedUid)) {
      setExpandedList(expandedList.filter((id) => id !== clickedUid));
    } else {
      setExpandedList([...expandedList, clickedUid]);
    }
  };
  React.useEffect(() => {
    if (
      children &&
      children.length > 0 &&
      children.every((child) => selectedList.includes(child.uid)) &&
      !selectedList.includes(uid)
    ) {
      setSelectedList([...selectedList, uid]);
    }
  }, [selectedList, setSelectedList, parent, uid, children]);

  React.useEffect(() => {
    if (
      parent &&
      selectedList.includes(parent.uid) &&
      !selectedList.includes(uid)
    ) {
      const childrenUids = getChildrenUids(parent);
      setSelectedList([...selectedList, ...childrenUids]);
    }
  }, [selectedList, setSelectedList, parent, uid]);

  return (
    <Styled.Indentation
      isRootElement={uid.split(preferredSeparator).length === 1}
    >
      <Styled.TreeItem isTopItem={!!isFirstElement}>
        <FlexContainer>
          <div css={{ width: theme.spacing.spacing04 }}>
            {children && children.length > 0 ? (
              <ToggleIcon
                animate={expandedList.includes(uid)}
                cursor="pointer"
                onClick={() => handleExpand(uid)}
              >
                <SVGIcon name="down" />
              </ToggleIcon>
            ) : (
              <ToggleIcon>
                <Styled.MinusIcon>
                  <SVGIcon size="sm" name="minus" />
                </Styled.MinusIcon>
              </ToggleIcon>
            )}
          </div>
          <Styled.CheckboxWrap>
            <Checkbox
              isIndeterminate={indeterminate.includes(uid)}
              checked={selectedList.includes(uid)}
              id={uid}
              labelText={label}
              onChange={() => handleSelect({ uid, label, children })}
            />
          </Styled.CheckboxWrap>
        </FlexContainer>
      </Styled.TreeItem>
      {expandedList.includes(uid) &&
        children &&
        children.length > 0 &&
        children.map((child) => (
          <RenderComposition
            key={child.uid}
            parent={{ uid, label, children }}
            setSelectedList={setSelectedList}
            setExpandedList={setExpandedList}
            selectedList={selectedList}
            expandedList={expandedList}
            preferredSeparator={preferredSeparator}
            indeterminate={indeterminate}
            {...child}
          />
        ))}
    </Styled.Indentation>
  );
}
