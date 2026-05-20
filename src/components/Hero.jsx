import { motion } from "framer-motion";

import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Cloud,
  Cpu,
} from "lucide-react";

import MagneticButton from "./MagneticButton";
import ParallaxSection from "./ParallaxSection";

export default function Hero() {

  return (
    <section
      className="
        relative
        min-h-screen
        flex
        items-center
        overflow-hidden
      "
    >

      {/* BACKGROUND LIGHTS */}
      <div className="
        absolute
        top-[-200px]
        left-[-100px]
        w-[500px]
        h-[500px]
        bg-cyan-500/10
        blur-[160px]
        rounded-full
      " />

      <div className="
        absolute
        bottom-[-200px]
        right-[-100px]
        w-[500px]
        h-[500px]
        bg-violet-500/10
        blur-[160px]
        rounded-full
      " />

      {/* CONTENT */}
      <div className="container-premium relative z-10">

        <div className="
          grid
          lg:grid-cols-2
          gap-20
          items-center
        ">

          {/* LEFT SIDE */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
          >

            {/* BADGE */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
                duration: 1,
              }}
              className="
                inline-flex
                items-center
                gap-3
                px-5
                py-3
                rounded-full
                glass
                border
                border-cyan-400/10
                mb-10
              "
            >

              <Sparkles className="
                w-5
                h-5
                text-cyan-300
              " />

              <span className="
                text-sm
                uppercase
                tracking-[0.3em]
                text-cyan-200
              ">

                Future Enterprise Systems

              </span>

            </motion.div>

            {/* TITLE */}
            <motion.h1
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.4,
                duration: 1,
              }}
              className="title-premium"
            >

              Intelligent
              <br />

              <span className="
                bg-gradient-to-r
                from-cyan-300
                via-blue-400
                to-violet-400
                bg-clip-text
                text-transparent
              ">

                Cloud Platforms

              </span>

            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.6,
                duration: 1,
              }}
              className="
                text-premium
                mt-10
              "
            >

              We engineer premium enterprise systems,
              scalable SaaS infrastructures,
              intelligent cloud ecosystems,
              and next-generation digital platforms
              for modern businesses worldwide.

            </motion.p>

            {/* BUTTONS */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.8,
                duration: 1,
              }}
              className="
                flex
                flex-wrap
                items-center
                gap-6
                mt-14
              "
            >

              {/* PRIMARY BUTTON */}
              <MagneticButton
                className="
                  button-premium
                  px-8
                  py-5
                  rounded-2xl
                  bg-gradient-to-r
                  from-cyan-400
                  via-blue-500
                  to-violet-500
                  text-white
                  font-bold
                  shadow-2xl
                  shadow-cyan-500/20
                "
              >

                Start Project

                <ArrowRight className="
                  w-5
                  h-5
                " />

              </MagneticButton>

              {/* SECOND BUTTON */}
              <button
                className="
                  glass
                  px-8
                  py-5
                  rounded-2xl
                  text-white
                  font-semibold
                  hover:border-cyan-400/20
                  transition-all
                "
              >

                Explore Systems

              </button>

            </motion.div>

            {/* FEATURES */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1,
                duration: 1,
              }}
              className="
                flex
                flex-wrap
                gap-8
                mt-16
              "
            >

              {[
                {
                  icon: ShieldCheck,
                  text: "Enterprise Security",
                },

                {
                  icon: Cloud,
                  text: "Cloud Infrastructure",
                },

                {
                  icon: Cpu,
                  text: "AI Automation",
                },

              ].map((item, index) => {

                const Icon = item.icon;

                return (

                  <div
                    key={index}
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >

                    <div className="
                      w-12
                      h-12
                      rounded-2xl
                      bg-white/5
                      border
                      border-white/10
                      flex
                      items-center
                      justify-center
                    ">

                      <Icon className="
                        w-5
                        h-5
                        text-cyan-300
                      " />

                    </div>

                    <span className="
                      text-slate-300
                      font-medium
                    ">

                      {item.text}

                    </span>

                  </div>

                );
              })}

            </motion.div>

          </motion.div>

          {/* RIGHT SIDE */}
          <ParallaxSection offset={80}>

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 1.2,
              }}
              className="
                relative
                flex
                items-center
                justify-center
              "
            >

              {/* FLOATING CARD 1 */}
              <motion.div
                animate={{
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  top-10
                  -left-10
                  glass
                  rounded-3xl
                  px-6
                  py-5
                  z-20
                  border
                  border-cyan-400/10
                  shadow-2xl
                  shadow-cyan-500/10
                "
              >

                <p className="
                  text-slate-400
                  text-sm
                  mb-2
                ">

                  AI Performance

                </p>

                <h4 className="
                  text-3xl
                  font-black
                  text-white
                ">

                  +245%

                </h4>

              </motion.div>

              {/* FLOATING CARD 2 */}
              <motion.div
                animate={{
                  y: [0, 18, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  bottom-10
                  -right-10
                  glass
                  rounded-3xl
                  px-6
                  py-5
                  z-20
                  border
                  border-violet-400/10
                  shadow-2xl
                  shadow-violet-500/10
                "
              >

                <p className="
                  text-slate-400
                  text-sm
                  mb-2
                ">

                  Cloud Security

                </p>

                <h4 className="
                  text-3xl
                  font-black
                  text-white
                ">

                  99.9%

                </h4>

              </motion.div>

              {/* MAIN CARD */}
              <motion.div
                animate={{
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  premium-image
                  ultra-float
                  glass
                  w-full
                  max-w-[650px]
                  p-10
                  relative
                "
              >

                {/* HEADER */}
                <div className="
                  flex
                  items-center
                  justify-between
                  mb-10
                ">

                  <div>

                    <p className="
                      text-slate-400
                      text-sm
                      mb-2
                    ">

                      Enterprise Dashboard

                    </p>

                    <h3 className="
                      text-3xl
                      font-black
                      text-white
                    ">

                      Cloud Infrastructure

                    </h3>

                  </div>

                  <div className="
                    w-5
                    h-5
                    rounded-full
                    bg-cyan-400
                    animate-pulse
                  " />

                </div>

                {/* GRAPH */}
                <div className="
                  h-[240px]
                  rounded-[28px]
                  bg-gradient-to-br
                  from-cyan-500/10
                  via-blue-500/10
                  to-violet-500/10
                  border
                  border-white/10
                  relative
                  overflow-hidden
                ">

                  <div className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    flex
                    items-end
                    justify-around
                    h-full
                    px-8
                    pb-8
                  ">

                    {[40, 75, 55, 90, 65, 100].map((height, index) => (

                      <motion.div
                        key={index}
                        initial={{
                          height: 0,
                        }}
                        animate={{
                          height: `${height}%`,
                        }}
                        transition={{
                          delay: index * 0.15,
                          duration: 1,
                        }}
                        className="
                          w-10
                          rounded-t-full
                          bg-gradient-to-t
                          from-cyan-400
                          via-blue-500
                          to-violet-500
                          shadow-xl
                        "
                      />

                    ))}

                  </div>

                </div>

                {/* STATS */}
                <div className="
                  grid
                  grid-cols-3
                  gap-6
                  mt-10
                ">

                  {[
                    {
                      value: "99.9%",
                      label: "Uptime",
                    },

                    {
                      value: "24/7",
                      label: "Monitoring",
                    },

                    {
                      value: "AI",
                      label: "Automation",
                    },

                  ].map((stat, index) => (

                    <div
                      key={index}
                      className="
                        glass
                        rounded-2xl
                        p-5
                        text-center
                      "
                    >

                      <h4 className="
                        text-2xl
                        font-black
                        text-white
                        mb-2
                      ">

                        {stat.value}

                      </h4>

                      <p className="
                        text-slate-400
                        text-sm
                      ">

                        {stat.label}

                      </p>

                    </div>

                  ))}

                </div>

              </motion.div>

            </motion.div>

          </ParallaxSection>

        </div>

      </div>

    </section>
  );
}