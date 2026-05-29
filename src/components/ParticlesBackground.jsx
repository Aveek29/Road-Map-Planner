import React, { memo, useMemo } from "react";

export const ParticlesBackground = memo(function ParticlesBackground() {
  // Generate random static characteristics for 20 particles
  const particles = useMemo(() => {
    const list = [];
    const colors = [
      "rgba(34, 211, 238, 0.15)", // Cyber cyan
      "rgba(168, 85, 247, 0.15)",  // Neon purple
      "rgba(244, 63, 94, 0.15)",   // Hot pink
      "rgba(52, 211, 153, 0.15)"   // Mint green
    ];

    for (let i = 0; i < 20; i++) {
      list.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 120 + 40, // 40px to 160px size
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: Math.random() * 20 + 20, // 20s to 40s
        delay: Math.random() * -20 // start immediately in mid-cycle
      });
    }
    return list;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-slate-950">
      {/* Dynamic drifting glow particles */}
      <svg className="w-full h-full opacity-60 filter blur-[60px]" xmlns="http://www.w3.org/2000/svg">
        {particles.map((p) => (
          <circle
            key={p.id}
            cx={`${p.x}%`}
            cy={`${p.y}%`}
            r={p.size}
            fill={p.color}
            style={{
              animation: `float-particle ${p.duration}s infinite ease-in-out alternate`,
              animationDelay: `${p.delay}s`,
              transformOrigin: "center"
            }}
          />
        ))}
      </svg>

      {/* Cyber Grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px"
        }}
      />

      {/* Radial fade to edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(2,6,23,0.8)_80%)]" />
    </div>
  );
});
