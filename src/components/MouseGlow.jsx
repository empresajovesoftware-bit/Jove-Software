import { useEffect, useState } from "react";

import { motion } from "framer-motion";

export default function MouseGlow() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {

    const updateMouse = (e) => {

      setPosition({
        x: e.clientX,
        y: e.clientY,
      });

    };

    window.addEventListener("mousemove", updateMouse);

    return () => window.removeEventListener(
      "mousemove",
      updateMouse
    );

  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 250,
        y: position.y - 250,
      }}
      transition={{
        type: "spring",
        damping: 30,
        stiffness: 120,
        mass: 0.8,
      }}
      className="
        fixed
        top-0
        left-0
        w-[500px]
        h-[500px]
        rounded-full
        pointer-events-none
        z-[1]
        opacity-40
        blur-[120px]
        bg-cyan-400/20
      "
    />
  );
}