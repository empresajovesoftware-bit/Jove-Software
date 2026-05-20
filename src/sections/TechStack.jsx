import { motion } from "framer-motion";

const techs = [
  "React",
  "Artificial Intelligence",
  "Cloud Infrastructure",
  "Node.js",
  "Cybersecurity",
  "Automation",
  "Enterprise APIs",
  "Data Systems",
  "Scalable SaaS",
  "Analytics",
  "Global Networks",
  "Modern UI/UX",
];

export default function TechStack() {
  return (
    <section className="relative py-36 bg-[#020617] overflow-hidden">

      {/* BG LIGHT */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[700px] bg-cyan-500/10 blur-[180px] rounded-full" />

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
          className="text-center max-w-4xl mx-auto"
        >

          <p className="text-cyan-300 tracking-[0.3em] uppercase text-sm mb-5">

            Technology Ecosystem

          </p>

          <h2 className="text-5xl md:text-6xl font-black leading-tight">

            Advanced
            <br />

            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">

              Enterprise Infrastructure

            </span>

          </h2>

          <p className="text-slate-400 text-lg leading-relaxed mt-8">

            We build scalable enterprise ecosystems powered by
            modern technologies, cloud infrastructures, AI systems,
            and next-generation software architectures.

          </p>

        </motion.div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-24">

          {techs.map((tech, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.05,
                duration: 0.7,
              }}
              viewport={{
                once: true,
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="glass rounded-[28px] border border-white/10 p-8 text-center"
            >

              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-400 via-blue-500 to-violet-500 mx-auto flex items-center justify-center shadow-2xl shadow-cyan-500/20">

                <div className="w-6 h-6 rounded-full bg-white" />

              </div>

              <h3 className="text-xl font-bold text-white mt-6">

                {tech}

              </h3>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}