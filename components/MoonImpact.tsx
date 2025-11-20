"use client";

import React from "react";

export default function MoonImpact() {
  const gold = "rgba(226, 198, 117, 0.85)";
  const teal = "rgba(15, 180, 169, 0.85)";
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{ fontWeight: 600, color: "var(--gold)" }}>
          Saturn V ? Economic Overlay (1960s)
        </div>
        <div className="legend">
          <span className="key">
            <span className="swatch gold" />
            Spending & Jobs
          </span>
          <span className="key">
            <span className="swatch teal" />
            Technology Spillover
          </span>
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0 }}>
        <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" className="glow" style={{ width: "100%", height: "100%" }}>
          <defs>
            <linearGradient id="smoke" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="rgba(226,198,117,0.35)" />
              <stop offset="100%" stopColor="rgba(15,180,169,0.0)" />
            </linearGradient>
          </defs>
          {/* Launch pad base */}
          <rect x="120" y="560" width="220" height="20" fill={teal} opacity="0.35" />
          {/* Smoke plume */}
          <path d="M220,560 C260,520 320,520 360,560 C340,600 300,640 240,660 C180,640 140,600 120,560 Z" fill="url(#smoke)" />
          {/* Saturn V stylized */}
          <g transform="translate(220, 240)">
            <rect x="-20" y="0" width="40" height="260" fill={gold} opacity="0.9" />
            <rect x="-24" y="240" width="48" height="18" fill={teal} opacity="0.8" />
            <rect x="-12" y="-28" width="24" height="28" fill={gold} opacity="0.9" />
            <polygon points="-22,260 -8,292 8,292 22,260" fill={teal} opacity="0.9" />
            {/* Stripes */}
            <rect x="-20" y="60" width="40" height="6" fill={teal} opacity="0.8" />
            <rect x="-20" y="120" width="40" height="6" fill={teal} opacity="0.8" />
            <rect x="-20" y="180" width="40" height="6" fill={teal} opacity="0.8" />
          </g>
          {/* Overlay callouts */}
          <g>
            <line x1="260" y1="260" x2="520" y2="140" stroke={gold} strokeWidth="2" />
            <circle cx="520" cy="140" r="4" fill={gold} />
            <text x="532" y="144" fill={gold} fontSize="14">R&D contracts, avionics, IC demand</text>
          </g>
          <g>
            <line x1="260" y1="380" x2="520" y2="300" stroke={teal} strokeWidth="2" />
            <circle cx="520" cy="300" r="4" fill={teal} />
            <text x="532" y="304" fill={teal} fontSize="14">Supplier networks, skilled employment</text>
          </g>
          <g>
            <line x1="260" y1="520" x2="520" y2="480" stroke={gold} strokeWidth="2" />
            <circle cx="520" cy="480" r="4" fill={gold} />
            <text x="532" y="484" fill={gold} fontSize="14">Approx. $25B+ 1960s NASA spend</text>
          </g>
        </svg>
      </div>
    </div>
  );
}

