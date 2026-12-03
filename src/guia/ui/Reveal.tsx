import { useEffect, useRef, useState, type ReactNode } from "react";

/** Presentation-only reveal; content stays visible without an observer. */
export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: 0 | 1 | 2 | 3 }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    )
      return;
    setReady(true);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`abertura-reveal abertura-delay-${delay}${ready ? " is-ready" : ""}${visible ? " is-visible" : ""}`}
    >
      {children}
    </div>
  );
}
