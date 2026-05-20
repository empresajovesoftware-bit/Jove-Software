export default function BackgroundEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* GRID */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* LIGHT TOP */}
      <div className="absolute top-[-300px] left-[-250px] w-[700px] h-[700px] bg-cyan-500/20 blur-[180px] rounded-full animate-pulse" />

      {/* LIGHT BOTTOM */}
      <div className="absolute bottom-[-300px] right-[-250px] w-[700px] h-[700px] bg-violet-500/20 blur-[180px] rounded-full animate-pulse" />

      {/* CENTER GLOW */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 blur-[140px] rounded-full" />

      {/* FLOATING ORBS */}
      <div className="absolute top-[20%] right-[15%] w-5 h-5 bg-cyan-400 rounded-full blur-sm animate-bounce" />

      <div className="absolute bottom-[25%] left-[10%] w-4 h-4 bg-violet-400 rounded-full blur-sm animate-pulse" />

      <div className="absolute top-[50%] left-[45%] w-3 h-3 bg-blue-400 rounded-full blur-sm animate-ping" />

    </div>
  );
}