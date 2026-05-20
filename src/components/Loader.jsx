import { motion } from "framer-motion";

export default function Loader() {

  return (
    <motion.div
      initial={{
        opacity:1,
      }}
      exit={{
        opacity:0,
      }}
      transition={{
        duration:1,
      }}
      className="
        fixed
        inset-0
        z-[99999]
        bg-[#020617]
        flex
        items-center
        justify-center
        overflow-hidden
      "
    >

      {/* GLOW */}
      <div className="
        absolute
        w-[500px]
        h-[500px]
        rounded-full
        bg-cyan-500/10
        blur-[120px]
      " />

      {/* CONTENT */}
      <div className="relative z-10 text-center">

        {/* LOGO */}
        <motion.div
          initial={{
            scale:0.7,
            opacity:0,
          }}
          animate={{
            scale:1,
            opacity:1,
          }}
          transition={{
            duration:1,
          }}
          className="
            mb-10
            flex
            items-center
            justify-center
          "
        >

          <div className="
            w-28
            h-28
            rounded-[32px]
            bg-gradient-to-br
            from-cyan-400
            via-blue-500
            to-violet-500
            flex
            items-center
            justify-center
            shadow-2xl
            shadow-cyan-500/20
          ">

            <span className="
              text-5xl
              font-black
              text-white
            ">

              J

            </span>

          </div>

        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{
            opacity:0,
            y:30,
          }}
          animate={{
            opacity:1,
            y:0,
          }}
          transition={{
            delay:0.3,
            duration:1,
          }}
          className="
            text-5xl
            md:text-7xl
            font-black
            tracking-tight
            text-white
          "
        >

          Jove Software

        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{
            opacity:0,
          }}
          animate={{
            opacity:1,
          }}
          transition={{
            delay:0.6,
            duration:1,
          }}
          className="
            mt-5
            text-cyan-300
            uppercase
            tracking-[0.35em]
            text-sm
          "
        >

          Enterprise Systems

        </motion.p>

        {/* LINE */}
        <motion.div
          initial={{
            width:0,
          }}
          animate={{
            width:"220px",
          }}
          transition={{
            delay:1,
            duration:1.2,
          }}
          className="
            h-[4px]
            mx-auto
            mt-12
            rounded-full
            bg-gradient-to-r
            from-cyan-400
            via-blue-500
            to-violet-500
          "
        />

      </div>

    </motion.div>
  );
}