import { motion } from "framer-motion";

export default function MagneticButton({
  children,
  className = "",
}) {

  return (
    <motion.button
      whileHover={{
        scale:1.05,
      }}

      whileTap={{
        scale:0.96,
      }}

      transition={{
        type:"spring",
        stiffness:300,
        damping:18,
      }}

      className={`
        relative
        overflow-hidden
        group
        ${className}
      `}
    >

      {/* GLOW */}
      <div className="
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition-all
        duration-500
        bg-white/10
      " />

      {/* CONTENT */}
      <span className="
        relative
        z-10
        flex
        items-center
        justify-center
        gap-3
      ">

        {children}

      </span>

    </motion.button>
  );
}