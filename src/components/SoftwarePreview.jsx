import { motion } from "framer-motion";

import {
  Activity,
  Shield,
  Cpu,
  Cloud,
  CheckCircle2,
} from "lucide-react";

export default function SoftwarePreview() {

  return (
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
        duration: 1.2,
      }}
      className="relative"
    >

      {/* MAIN PANEL */}
      <div className="glass rounded-[32px] p-6 md:p-8 overflow-hidden">

        {/* TOP */}
        <div className="flex items-center justify-between mb-8">

          <div>
            <h3 className="text-2xl font-bold text-white">

              Jove Cloud Systems

            </h3>

            <p className="text-slate-400 mt-2">

              Enterprise Infrastructure Dashboard

            </p>
          </div>

          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-400/20">

            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />

            <span className="text-sm text-emerald-300 font-medium">

              Systems Online

            </span>

          </div>

        </div>

        {/* METRICS */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* CARD 1 */}
          <div className="glass rounded-3xl p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400 text-sm">

                  Revenue Analytics

                </p>

                <h2 className="text-4xl font-black mt-3">

                  $84.3K

                </h2>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 flex items-center justify-center">

                <Activity className="w-7 h-7 text-cyan-300" />

              </div>

            </div>

            {/* GRAPH */}
            <div className="flex items-end gap-2 h-40 mt-8">

              {[40,60,55,75,90,72,95,88].map((height,index)=>(
                <motion.div
                  key={index}
                  initial={{
                    height:0,
                  }}
                  animate={{
                    height:`${height}%`,
                  }}
                  transition={{
                    delay:index * 0.08,
                    duration:0.7,
                  }}
                  className="flex-1 rounded-t-full bg-gradient-to-t from-cyan-500 to-blue-400"
                />
              ))}

            </div>

          </div>

          {/* CARD 2 */}
          <div className="glass rounded-3xl p-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-slate-400 text-sm">

                  AI Infrastructure

                </p>

                <h2 className="text-4xl font-black mt-3">

                  99%

                </h2>

              </div>

              <div className="w-14 h-14 rounded-2xl bg-violet-500/10 flex items-center justify-center">

                <Cpu className="w-7 h-7 text-violet-300" />

              </div>

            </div>

            {/* PROGRESS */}
            <div className="mt-10 space-y-5">

              {[
                {
                  label:"Neural Systems",
                  value:"98%",
                },

                {
                  label:"Cloud Scaling",
                  value:"94%",
                },

                {
                  label:"Security Layer",
                  value:"99%",
                },

              ].map((item,index)=>(
                <div key={index}>

                  <div className="flex justify-between mb-2">

                    <span className="text-sm text-slate-300">

                      {item.label}

                    </span>

                    <span className="text-sm text-cyan-300">

                      {item.value}

                    </span>

                  </div>

                  <div className="w-full h-2 rounded-full bg-white/5 overflow-hidden">

                    <motion.div
                      initial={{
                        width:0,
                      }}
                      animate={{
                        width:item.value,
                      }}
                      transition={{
                        delay:index * 0.2,
                        duration:1,
                      }}
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
                    />

                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">

          {/* TERMINAL */}
          <div className="glass rounded-3xl p-6">

            <div className="flex items-center gap-2 mb-6">

              <div className="w-3 h-3 rounded-full bg-red-400" />

              <div className="w-3 h-3 rounded-full bg-yellow-400" />

              <div className="w-3 h-3 rounded-full bg-green-400" />

            </div>

            <div className="space-y-4 font-mono text-sm">

              <p className="text-emerald-300">

                ✓ deployment successful

              </p>

              <p className="text-cyan-300">

                ✓ cloud systems connected

              </p>

              <p className="text-violet-300">

                ✓ AI infrastructure online

              </p>

              <p className="text-slate-400">

                initializing edge network...

              </p>

            </div>

          </div>

          {/* STATUS */}
          <div className="glass rounded-3xl p-6">

            <div className="flex items-center justify-between mb-8">

              <h4 className="text-lg font-bold">

                Global Systems

              </h4>

              <Cloud className="w-6 h-6 text-cyan-300" />

            </div>

            <div className="space-y-5">

              {[
                {
                  icon:Shield,
                  text:"Enterprise Security",
                },

                {
                  icon:CheckCircle2,
                  text:"Infrastructure Stable",
                },

                {
                  icon:Activity,
                  text:"Realtime Monitoring",
                },

              ].map((item,index)=>{

                const Icon = item.icon;

                return(
                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >

                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center">

                      <Icon className="w-5 h-5 text-cyan-300" />

                    </div>

                    <span className="text-slate-300">

                      {item.text}

                    </span>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}