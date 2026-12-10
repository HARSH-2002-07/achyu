"use client";

import * as React from "react";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  /** delay in ms before the animation starts after entering the viewport */
  delay?: number;
  /** vertical translate distance in px */
  y?: number;
  /** render as a different element, defaults to div */
  as?: keyof React.JSX.IntrinsicElements;
  once?: boolean;
}

/**
 * Reusable fade-up-on-scroll component using IntersectionObserver.
 * Fades from opacity 0 + translateY(20px) to opacity 1 + translateY(0)
 * over 600ms ease when the element enters the viewport.
 */
export function FadeIn({
  children,
  className = "",
  delay = 0,
  y = 20,
  as = "div",
  once = true,
}: FadeInProps) {
  const ref = React.useRef<HTMLElement | null>(null);
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once]);

  const Tag = as as React.ElementType;

  return (
    <Tag
      ref={ref as React.Ref<HTMLElement>}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity 600ms ease ${delay}ms, transform 600ms ease ${delay}ms`,
        willChange: "opacity, transform",
      }}
    >
      {children}
    </Tag>
  );
}
