import * as React from "react";
import { useDisclosure } from "../../../hooks";
import { PopoverConfig } from "../types";
import { NavigationBarContext } from "./context";

type Props = {
  children: React.ReactNode;
  popoverConfig?: PopoverConfig;
};

const popoverConfigDefault = {
  triggerOn: "hover",
  closeOn: "hover",
  position: "start",
} as const;

export function NavigationBarProvider({
  children,
  popoverConfig = popoverConfigDefault,
}: Props) {
  const { isOpen: isExpanded, toggle: setIsExpanded } = useDisclosure();
  const {
    isOpen: isExpandedDone,
    close: closeExpandedDone,
    toggle: setExpandedDone,
  } = useDisclosure();

  const handleExpand = React.useCallback(() => {
    if (isExpanded) {
      closeExpandedDone();
    }
    setIsExpanded();
  }, [isExpanded, closeExpandedDone, setIsExpanded]);

  const value = React.useMemo(
    () => ({
      expanded: isExpanded,
      expandedDone: isExpandedDone,
      handleExpand,
      popoverConfig,
      setExpanded: setIsExpanded,
      setExpandedDone,
    }),
    [
      isExpanded,
      isExpandedDone,
      handleExpand,
      popoverConfig,
      setIsExpanded,
      setExpandedDone,
    ]
  );

  return (
    <NavigationBarContext.Provider value={value}>
      {children}
    </NavigationBarContext.Provider>
  );
}
