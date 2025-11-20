"use client";

import React from "react";

const regions = [
  { name: "North America", gdp: "Slow ?", x: "18%", y: "28%" },
  { name: "Europe", gdp: "Moderate ?", x: "46%", y: "26%" },
  { name: "Asia", gdp: "Mixed ?", x: "68%", y: "34%" },
  { name: "Latin America", gdp: "Uneven", x: "28%", y: "54%" },
  { name: "Africa", gdp: "Low", x: "50%", y: "58%" },
];

export default function GDPRegions() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {regions.map((r) => (
        <div
          key={r.name}
          className="panel glow"
          style={{
            position: "absolute",
            left: r.x,
            top: r.y,
            transform: "translate(-50%, -50%)",
            width: 220,
          }}
        >
          <div style={{ color: "var(--muted)", fontSize: 12 }}>{r.name}</div>
          <div style={{ color: "var(--gold)", fontWeight: 700, fontSize: 20 }}>{r.gdp}</div>
          <div style={{ color: "var(--muted)", fontSize: 12 }}>1969 regional signals</div>
        </div>
      ))}
    </div>
  );
}

