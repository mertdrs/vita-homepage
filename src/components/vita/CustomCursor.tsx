import { useEffect, useRef } from "react";

export function CustomCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cursor = ref.current;
    if (!cursor || window.matchMedia("(pointer: coarse)").matches) return;
    const label = labelRef.current;
    let x = -40, y = -40, tx = -40, ty = -40, raf = 0;
    const move = (event: PointerEvent) => {
      tx = event.clientX;
      ty = event.clientY;
      cursor.toggleAttribute("data-visible", true);
    };
    const over = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>("a, button, [data-cursor-label]");
      cursor.toggleAttribute("data-active", Boolean(target));
      if (label) label.textContent = target?.dataset.cursorLabel ?? (target ? "Öffnen" : "");
    };
    const down = () => cursor.toggleAttribute("data-pressed", true);
    const up = () => cursor.removeAttribute("data-pressed");
    const render = () => {
      x += (tx - x) * 0.16; y += (ty - y) * 0.16;
      cursor.style.transform = `translate3d(${x}px,${y}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerover", over);
    render();
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerover", over);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div ref={ref} className="cursor-ring" aria-hidden="true"><i /><span ref={labelRef} /></div>;
}