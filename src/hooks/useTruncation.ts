import { useLayoutEffect, useState, useCallback } from "react";

type UseTruncationOptions = {
  key?: unknown;
};

type UseTruncationResult = {
  isTruncated: boolean;
  targetRef: (node: HTMLElement | null) => void;
};

/**
 * Determines whether a single-line element is cut by its container
 * (`scrollWidth > clientWidth`). Recalculates when the element is resized.
 */
export function useTruncation({
  key,
}: UseTruncationOptions = {}): UseTruncationResult {
  const [element, setElement] = useState<HTMLElement | null>(null);
  const [isTruncated, setIsTruncated] = useState(false);

  const targetRef = useCallback((node: HTMLElement | null) => {
    setElement(node);
  }, []);

  const checkTruncation = useCallback(() => {
    if (!element) {
      setIsTruncated(false);
      return;
    }

    setIsTruncated(element.scrollWidth > element.clientWidth);
  }, [element]);

  useLayoutEffect(() => {
    if (!element) {
      setIsTruncated(false);
      return;
    }

    checkTruncation();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(() => {
        checkTruncation();
      });
      observer.observe(element);

      return () => {
        observer.disconnect();
      };
    }
  }, [element, key, checkTruncation]);

  return {
    isTruncated,
    targetRef,
  };
}
