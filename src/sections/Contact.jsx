import { motion } from "framer-motion";

import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
} from "lucide-react";

export default function Contact() {

  return (
    <section className="relative py-32 overflow-hidden">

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

      <div className="container-premium relative z-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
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
              duration:1,
            }}
            viewport={{
              once:true,
            }}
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
                text-sm
                uppercase
                tracking-[0.3em]
                text-cyan-200
              ">

                Contact Jove Software

              </span>

            </div>

            <h2 className="title-premium">

              Let's Build
              <br />

              <span className="
                bg-gradient-to-r
                from-cyan-300
                via-blue-400
                to-violet-400
                bg-clip-text
                text-transparent
              ">

                Future Systems

              </span>

            </h2>

            <p className="text-premium mt-8">

              We create scalable enterprise platforms,
              intelligent cloud infrastructures,
              premium SaaS systems,
              and modern digital ecosystems
              for ambitious companies worldwide.

            </p>

            {/* INFO */}
            <div className="space-y-6 mt-14">

              {[
                {
                  icon:Mail,
                  title:"Email",
                  value:"contact@jovesoftware.com",
                },

                {
                  icon:Phone,
                  title:"Phone",
                  value:"+57 300 000 0000",
                },

                {
                  icon:MapPin,
                  title:"Location",
                  value:"Cartagena, Colombia",
                },

              ].map((item,index)=>{

                const Icon = item.icon;

                return(

                  <motion.div
                    key={index}
                    initial={{
                      opacity:0,
                      x:-20,
                    }}
                    whileInView={{
                      opacity:1,
                      x:0,
                    }}
                    transition={{
                      delay:index * 0.1,
                      duration:0.7,
                    }}
                    viewport={{
                      once:true,
                    }}
                    className="
                      glass
                      rounded-[28px]
                      p-6
                      flex
                      items-center
                      gap-5
                    "
                  >

                    <div className="
                      w-16
                      h-16
                      rounded-2xl
                      bg-gradient-to-br
                      from-cyan-400
                      to-violet-500
                      flex
                      items-center
                      justify-center
                      shadow-xl
                      shadow-cyan-500/10
                    ">

                      <Icon className="w-7 h-7 text-white" />

                    </div>

                    <div>

                      <p className="text-slate-400 text-sm mb-2">

                        {item.title}

                      </p>

                      <h4 className="text-lg font-semibold text-white">

                        {item.value}

                      </h4>

                    </div>

                  </motion.div>

                );
              })}

            </div>

          </motion.div>

          {/* RIGHT */}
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
              duration:1,
            }}
            viewport={{
              once:true,
            }}
            className="
              glass
              rounded-[40px]
              p-8
              md:p-10
              relative
              overflow-hidden
            "
          >

            {/* GLOW */}
            <div className="
              absolute
              top-0
              right-0
              w-[200px]
              h-[200px]
              bg-cyan-500/10
              blur-[80px]
              rounded-full
            " />

            <div className="relative z-10">

              <h3 className="
                text-3xl
                font-black
                text-white
                mb-3
              ">

                Start Your Project

              </h3>

              <p className="
                text-slate-400
                mb-10
              ">

                Tell us about your next enterprise platform.

              </p>

              <form className="space-y-6">

                {/* NAME */}
                <div>

                  <label className="
                    text-sm
                    text-slate-400
                    mb-3
                    block
                  ">

                    Full Name

                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="
                      w-full
                      px-6
                      py-5
                      rounded-2xl
                      bg-white/5
                      border
                      border-white/10
                      text-white
                      placeholder:text-slate-500
                      outline-none
                      focus:border-cyan-400/30
                      transition-all
                    "
                  />

                </div>

                {/* EMAIL */}
                <div>

                  <label className="
                    text-sm
                    text-slate-400
                    mb-3
                    block
                  ">

                    Email Address

                  </label>

                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="
                      w-full
                      px-6
                      py-5
                      rounded-2xl
                      bg-white/5
                      border
                      border-white/10
                      text-white
                      placeholder:text-slate-500
                      outline-none
                      focus:border-cyan-400/30
                      transition-all
                    "
                  />

                </div>

                {/* MESSAGE */}
                <div>

                  <label className="
                    text-sm
                    text-slate-400
                    mb-3
                    block
                  ">

                    Project Details

                  </label>

                  <textarea
                    rows="6"
                    placeholder="Tell us about your platform..."
                    className="
                      w-full
                      px-6
                      py-5
                      rounded-2xl
                      bg-white/5
                      border
                      border-white/10
                      text-white
                      placeholder:text-slate-500
                      outline-none
                      resize-none
                      focus:border-cyan-400/30
                      transition-all
                    "
                  />

                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className="
                    button-premium
                    w-full
                    py-5
                    rounded-2xl
                    bg-gradient-to-r
                    from-cyan-400
                    via-blue-500
                    to-violet-500
                    text-white
                    font-bold
                    shadow-xl
                    shadow-cyan-500/10
                    flex
                    items-center
                    justify-center
                    gap-3
                  "
                >

                  Send Project Request

                  <ArrowRight className="w-5 h-5" />

                </button>

              </form>

            </div>

          </motion.div>

        </div>

      </div>

    </section>
  );
}