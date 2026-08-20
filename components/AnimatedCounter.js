import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";

export default function AnimatedCounter({ value, suffix = "", duration = 1.6, isYear = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [display, setDisplay] = useState(isYear ? value + 6 : 0);

  useEffect(() => {
    if (!inView) return;
    const from = isYear ? value + 6 : 0;
    const controls = animate(from, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(v) {
        setDisplay(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, value, duration, isYear]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}
