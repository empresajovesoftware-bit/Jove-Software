import { useEffect, useState } from "react";

export default function CursorGlow() {

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  useEffect(() => {

    const move = (e) => {

      setPosition({
        x: e.clientX,
        y: e.clientY,
      });

    };

    window.addEventListener("mousemove", move);

    return () => {
      window.removeEventListener("mousemove", move);
    };

  }, []);

  return (
    <>
      {/* BIG GLOW */}
      <div
        className="fixed pointer-events-none z-[1] w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 transition-transform duration-300"
        style={{
          left: position.x - 250,
          top: position.y - 250,
          background:
            "radial-gradient(circle, rgba(34,211,238,0.7) 0%, rgba(59,130,246,0.35) 40%, transparent 70%)",
        }}
      />

      {/* SMALL CORE */}
      <div
        className="fixed pointer-events-none z-[2] w-40 h-40 rounded-full blur-[70px] opacity-30 transition-transform duration-200"
        style={{
          left: position.x - 80,
          top: position.y - 80,
          background:
            "radial-gradient(circle, rgba(139,92,246,0.6) 0%, transparent 70%)",
        }}
      />
    </>
  );
}