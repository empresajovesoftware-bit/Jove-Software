import { motion } from "framer-motion";

import {
  Sparkles,
  GitCommit,
  Globe,
  Mail,
} from "lucide-react";

export default function Footer() {

  return (
    <footer className="relative overflow-hidden pt-24 pb-10">

      {/* BACKGROUND */}
      <div className="
        absolute
        inset-0
        bg-gradient-to-b
        from-transparent
        to-black/30
        pointer-events-none
      " />

      {/* LIGHT */}
      <div className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        w-[500px]
        h-[250px]
        bg-cyan-500/10
        blur-[120px]
        rounded-full
      " />

      <div className="container-premium relative z-10">

        {/* TOP */}
        <div className="
          flex
          flex-col
          lg:flex-row
          items-start
          justify-between
          gap-16
          pb-16
          border-b
          border-white/10
        ">

          {/* BRAND */}
          <div className="max-w-2xl">

            <div className="flex items-center gap-5 mb-8">

              {/* LOGO */}
              <div className="
                w-16
                h-16
                rounded-3xl
                bg-gradient-to-br
                from-cyan-400
                via-blue-500
                to-violet-500
                flex
                items-center
                justify-center
                shadow-xl
                shadow-cyan-500/20
              ">

                <Sparkles className="w-8 h-8 text-white" />

              </div>

              <div>

                <h2 className="
                  text-3xl
                  font-black
                  text-white
                ">

                  Jove Software

                </h2>

                <p className="
                  text-cyan-300
                  uppercase
                  tracking-[0.25em]
                  text-xs
                  mt-2
                ">

                  Enterprise Systems

                </p>

              </div>

            </div>

            <p className="
              text-slate-400
              leading-relaxed
              text-lg
            ">

              Premium enterprise web systems,
              scalable SaaS infrastructures,
              cloud ecosystems,
              and intelligent digital platforms
              for modern companies worldwide.

            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-4 mt-10">

              {[
                GitCommit,
                Globe,
                Mail,
              ].map((Icon,index)=>(

                <motion.a
                  key={index}
                  whileHover={{
                    y:-4,
                  }}
                  href="#"
                  className="
                    glass
                    w-14
                    h-14
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    text-slate-300
                    hover:text-white
                    hover:border-cyan-400/20
                    transition-all
                  "
                >

                  <Icon className="w-6 h-6" />

                </motion.a>

              ))}

            </div>

          </div>

          {/* LINKS */}
          <div className="
            grid
            grid-cols-2
            sm:grid-cols-3
            gap-12
          ">

            {[
              {
                title:"Services",
                items:[
                  "Web Platforms",
                  "Cloud Systems",
                  "AI Systems",
                ],
              },

              {
                title:"Company",
                items:[
                  "Portfolio",
                  "Enterprise",
                  "Contact",
                ],
              },

              {
                title:"Resources",
                items:[
                  "Support",
                  "Privacy",
                  "Terms",
                ],
              },

            ].map((group,index)=>(

              <div key={index}>

                <h3 className="
                  text-white
                  font-bold
                  mb-6
                ">

                  {group.title}

                </h3>

                <div className="space-y-4">

                  {group.items.map((item,i)=>(

                    <a
                      key={i}
                      href="#"
                      className="
                        block
                        text-slate-400
                        hover:text-cyan-300
                        transition-all
                      "
                    >

                      {item}

                    </a>

                  ))}

                </div>

              </div>

            ))}

          </div>

        </div>

        {/* BOTTOM */}
        <div className="
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-5
          pt-8
        ">

          <p className="
            text-sm
            text-slate-500
          ">

            © 2026 Jove Software. All rights reserved.

          </p>

          <div className="
            flex
            items-center
            gap-6
          ">

            <a
              href="#"
              className="
                text-sm
                text-slate-500
                hover:text-cyan-300
                transition-all
              "
            >

              Privacy

            </a>

            <a
              href="#"
              className="
                text-sm
                text-slate-500
                hover:text-cyan-300
                transition-all
              "
            >

              Terms

            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}