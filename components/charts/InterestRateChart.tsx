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
  { y: 1965, st: 4.0, lt: 4.3 },
  { y: 1966, st: 4.8, lt: 5.0 },
  { y: 1967, st: 4.5, lt: 5.2 },
  { y: 1968, st: 5.3, lt: 5.7 },
  { y: 1969, st: 6.7, lt: 6.5 },
  { y: 1970, st: 6.4, lt: 7.2 },
  { y: 1971, st: 4.5, lt: 6.2 },
  { y: 1972, st: 4.3, lt: 6.3 },
];

export default function InterestRateChart() {
  return (
    <div style={{ width: "100%", height: "100%" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <div style={{ fontWeight: 600, color: "var(--gold)" }}>
          Short vs Long Rates (approx.), 1965?1972
        </div>
        <div className="legend">
          <span className="key">
            <span className="swatch teal" />
            Short-term
          </span>
          <span className="key">
            <span className="swatch gold" />
            Long-term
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
            domain={[0, 9]}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(10,39,41,0.85)",
              border: "1px solid rgba(226,198,117,0.25)",
              borderRadius: 10,
              color: "var(--text)",
            }}
            labelFormatter={(l) => `Year ${l}`}
            formatter={(v, name) => [`${v}%`, name === "st" ? "Short-term" : "Long-term"]}
          />
          <Line
            type="monotone"
            dataKey="st"
            stroke="var(--teal)"
            strokeWidth={3}
            dot={{ r: 3, stroke: "var(--teal)", strokeWidth: 1, fill: "var(--teal)" }}
            activeDot={{ r: 6 }}
            className="glow"
          />
          <Line
            type="monotone"
            dataKey="lt"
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

