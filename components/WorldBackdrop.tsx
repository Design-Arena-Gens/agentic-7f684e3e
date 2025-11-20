"use client";

import React from "react";

export default function WorldBackdrop({ subtle = false }: { subtle?: boolean }) {
  const gridColor = subtle ? "rgba(15, 180, 169, 0.25)" : "rgba(15, 180, 169, 0.45)";
  const glow = subtle ? "drop-shadow(0 0 12px rgba(15,180,169,.25))" : "drop-shadow(0 0 20px rgba(15,180,169,.4))";
  const gold = "rgba(226, 198, 117, 0.75)";

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg className="backdrop-grid" viewBox="0 0 1200 800" preserveAspectRatio="none">
        <defs>
          <radialGradient id="g" cx="20%" cy="10%">
            <stop offset="0%" stopColor="rgba(15,180,169,0.25)" />
            <stop offset="80%" stopColor="rgba(15,180,169,0.05)" />
            <stop offset="100%" stopColor="rgba(15,180,169,0)" />
          </radialGradient>
        </defs>

        <rect width="1200" height="800" fill="url(#g)" />

        {/* Lat/Long grid to evoke a globe */}
        {Array.from({ length: 8 }).map((_, i) => {
          const y = 100 + i * 80;
          return (
            <path
              key={`lat-${i}`}
              d={`M50,${y} C400,${y - 30} 800,${y + 30} 1150,${y}`}
              fill="none"
              stroke={gridColor}
              strokeWidth={1}
              style={{ filter: glow }}
            />
          );
        })}
        {Array.from({ length: 12 }).map((_, i) => {
          const x = 100 + i * 90;
          return (
            <path
              key={`lon-${i}`}
              d={`M${x},50 C${x - 40},200 ${x + 40},600 ${x},750`}
              fill="none"
              stroke={gridColor}
              strokeWidth={1}
              style={{ filter: glow }}
            />
          );
        })}

        {/* Minimal continents silhouettes (stylized blobs) */}
        <g opacity={subtle ? 0.28 : 0.42} style={{ filter: glow }}>
          <path
            d="M220,190 C300,160 420,180 520,220 C620,260 640,320 580,360 C520,400 420,380 320,360 C220,340 140,300 220,190 Z"
            fill="rgba(15,180,169,0.25)"
            stroke={gold}
            strokeOpacity="0.18"
          />
          <path
            d="M720,220 C800,200 900,210 1000,250 C1100,290 1080,340 1000,370 C920,400 820,390 760,360 C700,330 640,260 720,220 Z"
            fill="rgba(15,180,169,0.22)"
            stroke={gold}
            strokeOpacity="0.18"
          />
          <path
            d="M860,460 C920,450 980,460 1040,500 C1100,540 1040,590 980,600 C920,610 840,590 820,540 C800,490 800,470 860,460 Z"
            fill="rgba(15,180,169,0.20)"
            stroke={gold}
            strokeOpacity="0.18"
          />
          <path
            d="M380,470 C460,450 560,470 620,520 C680,570 600,610 520,620 C440,630 360,610 340,560 C320,510 300,490 380,470 Z"
            fill="rgba(15,180,169,0.20)"
            stroke={gold}
            strokeOpacity="0.18"
          />
        </g>

        {/* Floating economic icons (minimal) */}
        <g opacity={subtle ? 0.35 : 0.5}>
          {[{ x: 360, y: 300 }, { x: 900, y: 320 }, { x: 520, y: 540 }].map((p, i) => (
            <g key={i} transform={`translate(${p.x}, ${p.y})`}>
              <circle r="8" fill={gold} />
              <circle r="18" fill="none" stroke={gold} strokeOpacity="0.3" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

