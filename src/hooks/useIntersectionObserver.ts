"use client";

import { useCallback, useEffect, useState } from "react";

export function useIntersectionObserver<T extends Element>(options?: IntersectionObserverInit) {
  const [node, setNode] = useState<T | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const ref = useCallback((el: T | null) => {
    setNode(el);
  }, []);

  useEffect(() => {
    if (!node) return;

    const obs = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry?.isIntersecting ?? false);
    }, options);

    obs.observe(node);
    return () => obs.disconnect();
  }, [node, options?.root, options?.rootMargin, options?.threshold]);

  return { ref, isIntersecting };
}
