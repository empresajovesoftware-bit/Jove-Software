import { useEffect, useState } from "react";

export default function ParallaxBackground() {

  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {

    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-5]">

      {/* TOP LIGHT */}
      <div
        className="absolute w-[900px] h-[900px] rounded-full blur-[180px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.5), transparent 70%)",
          top: `${-200 + offsetY * 0.08}px`,
          left: "-200px",
        }}
      />

      {/* RIGHT LIGHT */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full blur-[180px] opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.45), transparent 70%)",
          top: `${400 - offsetY * 0.05}px`,
          right: "-200px",
        }}
      />

      {/* CENTER LIGHT */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[160px] opacity-10"
        style={{
          background:
            "radial-gradient(circle, rgba(59,130,246,0.45), transparent 70%)",
          top: `${900 - offsetY * 0.03}px`,
          left: "30%",
        }}
      />

    </div>
  );
}