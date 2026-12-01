import { useLayoutEffect, useState, useCallback, useRef } from "react";

export type UseTruncationOptions = {
  /** Whether truncation check is enabled (default: true). */
  enabled?: boolean;
  /** Additional dependencies to trigger recalculation (e.g. text content change). */
  deps?: unknown[];
};

export type UseTruncationResult = {
  isTruncated: boolean;
  targetRef: (node: HTMLElement | null) => void;
  element: HTMLElement | null;
  checkTruncation: () => void;
};

/**
 * Determines whether a single-line element is cut by its container
 * (`scrollWidth > clientWidth`). Recalculates when the element is resized.
 */
export function useTruncation({
  enabled = true,
  deps = [],
}: UseTruncationOptions = {}): UseTruncationResult {
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [isTruncated, setIsTruncated] = useState(false);
  const resizeObserverRef = useRef<ResizeObserver | null>(null);

  const targetRef = useCallback((node: HTMLElement | null) => {
    setElement(node);
  }, []);

  const checkTruncation = useCallback(() => {
    if (!element || !enabled) {
      setIsTruncated(false);
      return;
    }

    setIsTruncated(element.scrollWidth > element.clientWidth);
  }, [element, enabled]);

  useLayoutEffect(() => {
    if (!element || !enabled) {
      setIsTruncated(false);
      return;
    }

    checkTruncation();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(() => {
        checkTruncation();
      });
      observer.observe(element);
      resizeObserverRef.current = observer;

      return () => {
        observer.disconnect();
        resizeObserverRef.current = null;
      };
    }
  }, [element, enabled, checkTruncation, ...deps]);

  return {
    isTruncated,
    targetRef,
    element,
    checkTruncation,
  };
}
