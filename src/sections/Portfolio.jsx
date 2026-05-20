import { motion } from "framer-motion";

import {
  ArrowUpRight,
  Monitor,
  Database,
  ShieldCheck,
} from "lucide-react";

import MagneticCard from "../components/MagneticCard";

const projects = [
  {
    title: "Enterprise ERP System",
    category: "Business Platform",
    icon: Database,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
  },

  {
    title: "Cybersecurity Dashboard",
    category: "Realtime Monitoring",
    icon: ShieldCheck,
    image:
      "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=1400&auto=format&fit=crop",
  },

  {
    title: "SaaS Management Platform",
    category: "Cloud Infrastructure",
    icon: Monitor,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function Portfolio() {

  return (
    <section className="relative py-32 overflow-hidden">

      {/* LIGHTS */}
      <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-cyan-500/10 blur-[140px] rounded-full" />

      <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-violet-500/10 blur-[140px] rounded-full" />

      <div className="container-premium relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{
            opacity:0,
            y:30,
          }}
          whileInView={{
            opacity:1,
            y:0,
          }}
          transition={{
            duration:1,
          }}
          viewport={{
            once:true,
          }}
          className="text-center max-w-4xl mx-auto mb-24"
        >

          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full glass border border-cyan-400/10 mb-8">

            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />

            <span className="text-sm uppercase tracking-[0.3em] text-cyan-200">

              Premium Web Systems

            </span>

          </div>

          <h2 className="title-premium text-center">

            Enterprise
            <br />

            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">

              Web Platforms

            </span>

          </h2>

          <p className="text-premium mx-auto mt-8">

            Modern enterprise systems,
            scalable SaaS platforms,
            realtime dashboards,
            cloud infrastructures,
            and intelligent business solutions.

          </p>

        </motion.div>

        {/* GRID */}
        <div className="grid lg:grid-cols-3 gap-8">

          {projects.map((project,index)=>{

            const Icon = project.icon;

            return(

              <MagneticCard key={index}>

                <motion.div
                  initial={{
                    opacity:0,
                    y:40,
                  }}
                  whileInView={{
                    opacity:1,
                    y:0,
                  }}
                  transition={{
                    delay:index * 0.1,
                    duration:0.8,
                  }}
                  viewport={{
                    once:true,
                  }}
                  className="
                    glass
                    rounded-[34px]
                    overflow-hidden
                    group
                  "
                >

                  {/* IMAGE */}
                  <div className="relative overflow-hidden">

                    <img
                      src={project.image}
                      alt={project.title}
                      className="
                        premium-image
                        ultra-float
                        w-full
                        h-[320px]
                        object-cover
                      "
                    />

                    {/* OVERLAY */}
                    <div className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/60
                      via-transparent
                      to-transparent
                    " />

                    {/* ICON */}
                    <div className="
                      absolute
                      top-6
                      left-6
                      w-14
                      h-14
                      rounded-2xl
                      bg-black/30
                      backdrop-blur-xl
                      border
                      border-white/10
                      flex
                      items-center
                      justify-center
                    ">

                      <Icon className="w-7 h-7 text-cyan-300" />

                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="p-8">

                    <div className="flex items-center justify-between mb-6">

                      <span className="text-sm text-cyan-300 tracking-[0.2em] uppercase">

                        {project.category}

                      </span>

                      <div className="
                        w-12
                        h-12
                        rounded-2xl
                        bg-white/5
                        flex
                        items-center
                        justify-center
                        group-hover:bg-cyan-500/10
                        transition-all
                      ">

                        <ArrowUpRight className="w-5 h-5 text-cyan-300" />

                      </div>

                    </div>

                    <h3 className="text-3xl font-bold text-white leading-tight">

                      {project.title}

                    </h3>

                    <p className="text-slate-400 mt-5 leading-relaxed">

                      Enterprise-grade architecture,
                      realtime management systems,
                      cloud integrations,
                      scalable dashboards,
                      and intelligent digital ecosystems.

                    </p>

                  </div>

                </motion.div>

              </MagneticCard>

            );
          })}

        </div>

      </div>

    </section>
  );
}