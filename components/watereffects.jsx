
"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

export default function WaterEffects() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const cursorX = useSpring(mouseX, {
    stiffness: 120,
    damping: 22,
    mass: 0.5,
  });

  const cursorY = useSpring(mouseY, {
    stiffness: 120,
    damping: 22,
    mass: 0.5,
  });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");

    if (!finePointer.matches) return;

    document.documentElement.classList.add("water-cursor-enabled");

    const moveCursor = (event) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.documentElement.classList.remove("water-cursor-enabled");
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <div className="water-world" aria-hidden="true">
        <div className="water-depth" />
        <div className="water-glow" />
        <div className="water-rays" />
        <div className="water-vignette" />

        <div className="water-particles">
          {Array.from({ length: 24 }).map((_, index) => (
            <span
              key={index}
              className={`water-particle particle-${index % 8}`}
              style={{
                left: `${(index * 37 + 11) % 100}%`,
                animationDelay: `${(index % 9) * -1.7}s`,
                animationDuration: `${12 + (index % 7) * 3}s`,
              }}
            />
          ))}
        </div>
      </div>

      <motion.div
        className="water-cursor"
        style={{
          x: cursorX,
          y: cursorY,
        }}
        aria-hidden="true"
      >
        <span className="water-cursor-core" />
        <span className="water-cursor-ring" />
      </motion.div>
    </>
  );
}
