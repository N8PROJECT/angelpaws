"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export function Reveal({ children, className, delay = 0, stagger = false }: { children: ReactNode; className?: string; delay?: number; stagger?: boolean }) {
  const element = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = element.current;
    if (!node || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.visible = "";
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <div ref={element} className={className} data-reveal={stagger ? "stagger" : "group"} style={{ "--reveal-delay": `${delay}s` } as CSSProperties}><div>{children}</div></div>;
}
