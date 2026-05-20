import { motion } from "framer-motion";

export default function Background3D() {

  return (
    <div className="
      fixed
      inset-0
      overflow-hidden
      pointer-events-none
      z-[-5]
    ">

      {/* TOP LIGHT */}
      <motion.div
        animate={{
          x:[0,50,0],
          y:[0,-30,0],
        }}
        transition={{
          duration:14,
          repeat:Infinity,
          ease:"easeInOut",
        }}
        className="
          absolute
          top-[-200px]
          left-[-150px]
          w-[700px]
          h-[700px]
          rounded-full
          bg-cyan-500/10
          blur-[180px]
        "
      />

      {/* BOTTOM LIGHT */}
      <motion.div
        animate={{
          x:[0,-40,0],
          y:[0,40,0],
        }}
        transition={{
          duration:16,
          repeat:Infinity,
          ease:"easeInOut",
        }}
        className="
          absolute
          bottom-[-250px]
          right-[-150px]
          w-[700px]
          h-[700px]
          rounded-full
          bg-violet-500/10
          blur-[180px]
        "
      />

      {/* CENTER ORB */}
      <motion.div
        animate={{
          y:[0,-25,0],
          rotate:[0,8,0],
        }}
        transition={{
          duration:10,
          repeat:Infinity,
          ease:"easeInOut",
        }}
        className="
          absolute
          top-1/2
          left-1/2
          -translate-x-1/2
          -translate-y-1/2
          w-[400px]
          h-[400px]
          rounded-full
          border
          border-cyan-400/10
          backdrop-blur-3xl
          bg-white/[0.02]
          shadow-[0_0_120px_rgba(34,211,238,0.08)]
        "
      />

      {/* GRID */}
      <div className="
        absolute
        inset-0
        opacity-[0.04]
      "
      style={{
        backgroundImage:`
          linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
        `,
        backgroundSize:"90px 90px",
      }}
      />

      {/* NOISE */}
      <div className="
        absolute
        inset-0
        opacity-[0.03]
        mix-blend-soft-light
      "
      style={{
        backgroundImage:
          "url('https://grainy-gradients.vercel.app/noise.svg')",
      }}
      />

    </div>
  );
}