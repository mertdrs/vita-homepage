import { useEffect, useRef } from "react";

export function AmbientDetails() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = ref.current;
    if (!layer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        layer.style.setProperty("--pointer-x", `${event.clientX}px`);
        layer.style.setProperty("--pointer-y", `${event.clientY}px`);
        layer.style.setProperty("--drift-x", `${(event.clientX / window.innerWidth - 0.5) * 18}px`);
        layer.style.setProperty("--drift-y", `${(event.clientY / window.innerHeight - 0.5) * 18}px`);
      });
    };

    window.addEventListener("pointermove", update, { passive: true });
    return () => {
      window.removeEventListener("pointermove", update);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className="ambient-details" aria-hidden="true">
      <div className="ambient-grid" />
      <div className="ambient-glow" />
      <div className="registration-mark registration-mark-one"><span>01</span></div>
      <div className="registration-mark registration-mark-two"><span>07</span></div>
      <p className="edge-coordinate edge-coordinate-left">52° 31′ 12″ N</p>
      <p className="edge-coordinate edge-coordinate-right">SYSTEM / VITA / 2026</p>
    </div>
  );
}