import { useEffect, useState } from "react";

import { motion } from "framer-motion";

export default function CustomCursor() {

  const [position,setPosition] = useState({
    x:0,
    y:0,
  });

  const [isPointer,setIsPointer] = useState(false);

  useEffect(()=>{

    const moveCursor = (e)=>{

      setPosition({
        x:e.clientX,
        y:e.clientY,
      });

      const target = e.target;

      const clickable = target.closest(
        "button,a,input,textarea"
      );

      setIsPointer(!!clickable);
    };

    window.addEventListener("mousemove",moveCursor);

    return ()=>window.removeEventListener(
      "mousemove",
      moveCursor
    );

  },[]);

  return (
    <>

      {/* MAIN */}
      <motion.div
        animate={{
          x:position.x - 10,
          y:position.y - 10,
          scale:isPointer ? 1.8 : 1,
        }}
        transition={{
          type:"spring",
          stiffness:500,
          damping:28,
          mass:0.5,
        }}
        className="
          fixed
          top-0
          left-0
          w-5
          h-5
          rounded-full
          bg-cyan-400
          pointer-events-none
          z-[9999]
          mix-blend-screen
        "
      />

      {/* OUTLINE */}
      <motion.div
        animate={{
          x:position.x - 24,
          y:position.y - 24,
          scale:isPointer ? 1.5 : 1,
        }}
        transition={{
          type:"spring",
          stiffness:180,
          damping:18,
        }}
        className="
          fixed
          top-0
          left-0
          w-12
          h-12
          rounded-full
          border
          border-cyan-400/40
          pointer-events-none
          z-[9998]
          backdrop-blur-sm
        "
      />

    </>
  );
}