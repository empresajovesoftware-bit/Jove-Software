import { motion } from "framer-motion";

import Reveal from "../components/Reveal";

import {
  Globe,
  Database,
  ShieldCheck,
  Cpu,
  Cloud,
  BarChart3,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Enterprise Web Platforms",
    description:
      "Modern scalable web systems engineered for enterprise businesses and high-performance infrastructures.",
  },

  {
    icon: Database,
    title: "ERP & Management Systems",
    description:
      "Realtime business management platforms with automation, analytics, and intelligent workflows.",
  },

  {
    icon: ShieldCheck,
    title: "Cybersecurity Systems",
    description:
      "Advanced enterprise protection systems, secure architectures, and intelligent threat monitoring.",
  },

  {
    icon: Cpu,
    title: "AI Infrastructure",
    description:
      "Artificial intelligence integrations, automation systems, and scalable neural architectures.",
  },

  {
    icon: Cloud,
    title: "Cloud Ecosystems",
    description:
      "Cloud-native infrastructures, distributed systems, and modern scalable SaaS ecosystems.",
  },

  {
    icon: BarChart3,
    title: "Analytics & Dashboards",
    description:
      "Realtime analytics systems, premium dashboards, and enterprise monitoring solutions.",
  },
];

export default function Services() {

  return (
    <section
      id="services"
      className="relative py-24 md:py-32 overflow-hidden"
    >

      {/* LIGHTS */}
      <div className="
        absolute
        top-0
        left-0
        w-[450px]
        h-[450px]
        bg-cyan-500/10
        blur-[140px]
        rounded-full
      " />

      <div className="
        absolute
        bottom-0
        right-0
        w-[450px]
        h-[450px]
        bg-violet-500/10
        blur-[140px]
        rounded-full
      " />

      <Reveal>

        <div className="container-premium relative z-10">

          {/* HEADER */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            viewport={{
              once: true,
            }}
            className="
              text-center
              max-w-4xl
              mx-auto
              mb-20
              md:mb-24
            "
          >

            <div className="
              inline-flex
              items-center
              gap-3
              px-5
              py-3
              rounded-full
              glass
              border
              border-cyan-400/10
              mb-8
            ">

              <div className="
                w-2
                h-2
                rounded-full
                bg-cyan-400
                animate-pulse
              " />

              <span className="
                text-xs
                sm:text-sm
                uppercase
                tracking-[0.3em]
                text-cyan-200
              ">

                Premium Services

              </span>

            </div>

            <h2 className="title-premium">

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

                Enterprise Solutions

              </span>

            </h2>

            <p className="
              text-premium
              mx-auto
              mt-8
            ">

              Advanced software systems,
              intelligent cloud ecosystems,
              enterprise SaaS infrastructures,
              and premium digital platforms
              designed for modern companies.

            </p>

          </motion.div>

          {/* GRID */}
          <div className="
            grid
            md:grid-cols-2
            xl:grid-cols-3
            gap-6
            md:gap-8
          ">

            {services.map((service, index) => {

              const Icon = service.icon;

              return (

                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.8,
                  }}
                  viewport={{
                    once: true,
                  }}
                  whileHover={{
                    y: -10,
                  }}
                  className="
                    glass
                    holographic
                    premium-shine
                    rounded-[34px]
                    p-6
                    md:p-8
                    group
                    relative
                    overflow-hidden
                  "
                >

                  {/* GLOW */}
                  <div className="
                    absolute
                    inset-0
                    opacity-0
                    group-hover:opacity-100
                    transition-all
                    duration-500
                    bg-gradient-to-br
                    from-cyan-500/5
                    to-violet-500/5
                  " />

                  {/* ICON */}
                  <div className="
                    relative
                    z-10
                    w-16
                    h-16
                    md:w-20
                    md:h-20
                    rounded-3xl
                    bg-gradient-to-br
                    from-cyan-400
                    via-blue-500
                    to-violet-500
                    flex
                    items-center
                    justify-center
                    shadow-2xl
                    shadow-cyan-500/10
                    mb-8
                  ">

                    <Icon className="
                      w-8
                      h-8
                      md:w-10
                      md:h-10
                      text-white
                    " />

                  </div>

                  {/* CONTENT */}
                  <div className="relative z-10">

                    <h3 className="
                      text-xl
                      md:text-2xl
                      font-black
                      text-white
                      mb-5
                      leading-tight
                    ">

                      {service.title}

                    </h3>

                    <p className="
                      text-slate-400
                      leading-relaxed
                      text-base
                      md:text-lg
                    ">

                      {service.description}

                    </p>

                  </div>

                </motion.div>

              );
            })}

          </div>

        </div>

      </Reveal>

    </section>
  );
}