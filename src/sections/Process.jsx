import { motion } from "framer-motion";

const process = [
  {
    number: "01",
    title: "Research & Strategy",
    desc: "We analyze business infrastructure, user experience, scalability, and future digital opportunities.",
  },

  {
    number: "02",
    title: "System Architecture",
    desc: "Enterprise-grade architectures engineered for modern scalability, AI integration, and cloud ecosystems.",
  },

  {
    number: "03",
    title: "Development Process",
    desc: "Premium software engineering with advanced UI systems, performance optimization, and automation.",
  },

  {
    number: "04",
    title: "Launch & Growth",
    desc: "Global deployment, cloud infrastructure scaling, monitoring systems, and long-term optimization.",
  },
];

export default function Process() {
  return (
    <section className="relative py-36 bg-[#020617] overflow-hidden">

      {/* LIGHT */}
      <div className="absolute bottom-0 left-0 w-[700px] h-[700px] bg-violet-500/10 blur-[180px] rounded-full" />

      <div className="container-premium relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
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
          className="max-w-4xl"
        >

          <p className="text-cyan-300 tracking-[0.3em] uppercase text-sm mb-5">

            Development Process

          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight">

            Engineering
            <br />

            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">

              Digital Excellence

            </span>

          </h2>

          <p className="text-slate-400 text-lg leading-relaxed mt-8 max-w-3xl">

            We engineer scalable ecosystems, premium software systems,
            AI infrastructures, and next-generation digital experiences
            optimized for global companies and future technologies.

          </p>

        </motion.div>

        {/* STEPS */}
        <div className="grid lg:grid-cols-2 gap-8 mt-24">

          {process.map((item, index) => (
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
              className="relative glass rounded-[34px] border border-white/10 p-10 overflow-hidden"
            >

              {/* NUMBER */}
              <div className="absolute top-6 right-8 text-7xl font-black text-white/5">

                {item.number}

              </div>

              {/* CONTENT */}
              <div className="relative z-10">

                <div className="w-20 h-20 rounded-[28px] bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 flex items-center justify-center text-2xl font-black shadow-2xl shadow-cyan-500/20">

                  {item.number}

                </div>

                <h3 className="text-3xl font-black text-white mt-8">

                  {item.title}

                </h3>

                <p className="text-slate-400 leading-relaxed text-lg mt-5">

                  {item.desc}

                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}