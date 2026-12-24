export function HeroGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-transparent"
      style={{ perspective: "900px" }}
    >
      {/* Radial red glow */}
      <div
        className="absolute left-1/2 top-0 h-[560px] w-[820px] -translate-x-1/2 -translate-y-1/4 rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(142, 59, 59, 0.28) 0%, rgba(142, 59, 59, 0.08) 42%, transparent 72%)",
        }}
      />

      {/* CSS 3D perspective grid */}
      <div
        className="absolute inset-x-[-20%] bottom-[-25%] h-[85%] origin-bottom"
        style={{
          transform: "rotateX(58deg)",
          backgroundImage:
            "linear-gradient(to right, rgba(142, 59, 59, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(142, 59, 59, 0.14) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 55%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 55%, transparent 100%)",
        }}
      />

      {/* Soft vignette fade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 20%, transparent 80%, rgba(0,0,0,0.45) 100%)",
        }}
      />
    </div>
  );
}
