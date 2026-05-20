import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {

  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "0%",
      }}
      className="
        fixed
        top-0
        left-0
        right-0
        h-[4px]
        z-[99999]
        bg-gradient-to-r
        from-cyan-400
        via-blue-500
        to-violet-500
        shadow-[0_0_20px_rgba(34,211,238,0.6)]
      "
    />
  );
}