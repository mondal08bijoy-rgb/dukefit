import { useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 35, mass: 0.25 });
  const sy = useSpring(y, { stiffness: 500, damping: 35, mass: 0.25 });
  const ring = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    const over = (e) => {
      if (e.target.closest("a,button,[data-cursor]")) ring.current?.classList.add("cursor-hover");
    };
    const out = (e) => {
      if (e.target.closest("a,button,[data-cursor]")) ring.current?.classList.remove("cursor-hover");
    };
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerout", out);
    };
  }, [x, y]);

  if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return null;

  return (
    <motion.div ref={ring} className="custom-cursor" style={{ x: sx, y: sy }}>
      <span />
    </motion.div>
  );
}
