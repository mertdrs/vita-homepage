import { useEffect, useRef } from "react";

const GLYPHS = "∆◌/—+×<>0123456789";

export function ScrambleText({ children }: { children: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      const tick = () => {
        frame += 1;
        const settled = Math.floor(frame / 2);
        node.textContent = [...children].map((char, index) => {
          if (char === " " || index < settled) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }).join("");
        if (settled < children.length) requestAnimationFrame(tick);
        else node.textContent = children;
      };
      tick();
      observer.disconnect();
    }, { threshold: 0.7 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [children]);

  return <span ref={ref}>{children}</span>;
}