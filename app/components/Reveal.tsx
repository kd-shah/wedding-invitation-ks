"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type Anim = "rise" | "drop" | "grow" | "zoom" | "fade";

let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          observer?.unobserve(e.target);
        }
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
  );
  return observer;
}

/** Fades a card element in — growing, dropping or rising — when it scrolls into view. */
export function Reveal({
  as,
  anim = "rise",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}: {
  as?: ElementType;
  anim?: Anim;
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: ReactNode;
} & Record<string, unknown>) {
  const Tag = (as ?? "div") as ElementType;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    getObserver().observe(el);
    return () => getObserver().unobserve(el);
  }, []);

  return (
    <Tag
      ref={ref}
      className={`rv rv-${anim} ${className}`.trim()}
      style={{ "--d": `${delay}ms`, ...style } as React.CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}
