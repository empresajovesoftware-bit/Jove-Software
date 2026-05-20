import { useEffect, useState } from "react";

import { motion } from "framer-motion";

export default function Navbar() {

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(window.scrollY > 30);

    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener(
      "scroll",
      handleScroll
    );

  }, []);

  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 1,
      }}
      className={`
        fixed
        top-0
        left-0
        right-0
        z-[999]
        transition-all
        duration-500
        ${
          scrolled
            ? "py-4"
            : "py-6"
        }
      `}
    >

      <div className="container-premium">

        <div
          className={`
            flex
            items-center
            justify-between
            rounded-3xl
            border
            transition-all
            duration-500
            px-6
            md:px-8
            ${
              scrolled
                ? `
                  glass
                  border-white/10
                  py-4
                  shadow-2xl
                  shadow-cyan-500/5
                  backdrop-blur-2xl
                `
                : `
                  border-transparent
                  py-5
                `
            }
          `}
        >

          {/* LOGO */}
          <div className="
            flex
            items-center
            gap-4
          ">

            <div className="
              w-12
              h-12
              rounded-2xl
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

              <span className="
                text-white
                font-black
                text-xl
              ">

                J

              </span>

            </div>

            <div>

              <h1 className="
                text-white
                font-black
                text-lg
              ">

                Jove Software

              </h1>

              <p className="
                text-slate-400
                text-xs
                uppercase
                tracking-[0.25em]
              ">

                Enterprise Systems

              </p>

            </div>

          </div>

          {/* MENU */}
          <nav className="
            hidden
            md:flex
            items-center
            gap-10
          ">

            {[
              "Services",
              "Portfolio",
              "Contact",
            ].map((item,index)=>(

              <a
                key={index}
                href={`#${item.toLowerCase()}`}
                className="
                  text-slate-300
                  hover:text-cyan-300
                  transition-all
                  duration-300
                  font-medium
                "
              >

                {item}

              </a>

            ))}

          </nav>

          {/* BUTTON */}
          <button className="
            hidden
            md:flex
            button-premium
            px-6
            py-3
            rounded-2xl
            bg-gradient-to-r
            from-cyan-400
            via-blue-500
            to-violet-500
            text-white
            font-semibold
            shadow-xl
            shadow-cyan-500/20
          ">

            Start Project

          </button>

        </div>

      </div>

    </motion.header>
  );
}