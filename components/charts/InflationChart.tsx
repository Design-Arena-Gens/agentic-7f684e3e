"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import React from "react";

const data = [
  { y: 1965, v: 1.6 },
  { y: 1966, v: 2.9 },
  { y: 1967, v: 3.1 },
  { y: 1968, v: 4.2 },
  { y: 1969, v: 5.5 },
  { y: 1970, v: 5.8 },
  { y: 1971, v: 4.3 },
  { y: 1972, v: 3.3 },
  { y: 1973, v: 6.2 },
  { y: 1974, v: 11.0 },
  { y: 1975, v: 9.1 },
];

export default function InflationChart() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{ fontWeight: 600, color: "var(--gold)" }}>
          Macroeconomic Inflation, 1965?1975 (approx.)
        </div>
        <div className="legend">
          <span className="key">
            <span className="swatch gold" />
            CPI YoY
          </span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="90%">
        <LineChart data={data} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="rgba(226,198,117,0.12)" vertical={false} />
          <XAxis
            dataKey="y"
            stroke="rgba(226,198,117,0.45)"
            tick={{ fill: "rgba(232,240,239,0.85)", fontSize: 12 }}
          />
          <YAxis
            stroke="rgba(226,198,117,0.45)"
            tick={{ fill: "rgba(232,240,239,0.85)", fontSize: 12 }}
            tickFormatter={(v) => `${v}%`}
            width={50}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(10,39,41,0.85)",
              border: "1px solid rgba(226,198,117,0.25)",
              borderRadius: 10,
              color: "var(--text)",
            }}
            labelFormatter={(l) => `Year ${l}`}
            formatter={(v) => [`${v}%`, "Inflation"]}
          />
          <Line
            type="monotone"
            dataKey="v"
            stroke="var(--gold)"
            strokeWidth={3}
            dot={{ r: 3, stroke: "var(--gold)", strokeWidth: 1, fill: "var(--gold)" }}
            activeDot={{ r: 6 }}
            className="glow"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

