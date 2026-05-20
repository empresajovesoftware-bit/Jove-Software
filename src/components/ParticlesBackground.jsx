import { useCallback } from "react";

import Particles from "@tsparticles/react";

import { loadSlim } from "@tsparticles/slim";

export default function ParticlesBackground() {

  const particlesInit = useCallback(async(engine)=>{

    await loadSlim(engine);

  },[]);

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen:{
          enable:true,
          zIndex:-20,
        },

        background:{
          color:"transparent",
        },

        fpsLimit:120,

        particles:{
          number:{
            value:45,
          },

          color:{
            value:[
              "#22d3ee",
              "#8b5cf6",
              "#3b82f6",
            ],
          },

          links:{
            enable:true,

            color:"#22d3ee",

            distance:140,

            opacity:0.15,

            width:1,
          },

          move:{
            enable:true,

            speed:1,

            direction:"none",

            random:false,

            straight:false,

            outModes:{
              default:"bounce",
            },
          },

          opacity:{
            value:0.3,
          },

          size:{
            value:{
              min:1,
              max:4,
            },
          },
        },

        detectRetina:true,
      }}
    />
  );
}