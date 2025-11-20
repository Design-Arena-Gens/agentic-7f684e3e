"use client";

import { useEffect, useMemo, useState } from "react";
import WorldBackdrop from "@/components/WorldBackdrop";
import InflationChart from "@/components/charts/InflationChart";
import InterestRateChart from "@/components/charts/InterestRateChart";
import GDPRegions from "@/components/GDPRegions";
import MoonImpact from "@/components/MoonImpact";

type SceneDef = {
  id: number;
  title: string;
};

const scenes: SceneDef[] = [
  { id: 0, title: "SCENE 1 ? The World of 1969" },
  { id: 1, title: "SCENE 2 ? Inflation Rising" },
  { id: 2, title: "SCENE 3 ? 1969 Interest Rates" },
  { id: 3, title: "SCENE 4 ? Global GDP Slowdown" },
  { id: 4, title: "SCENE 5 ? Moon Landing Economic Impact" }
];

export default function Page() {
  const [active, setActive] = useState(0);
  const total = scenes.length;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key.toLowerCase() === "j") {
        setActive((s) => Math.min(total - 1, s + 1));
      }
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "k") {
        setActive((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [total]);

  const headerRight = useMemo(
    () => (
      <div className="legend">
        <span className="key">
          <span className="swatch gold" />
          Gold ? monetary signal
        </span>
        <span className="key">
          <span className="swatch teal" />
          Teal ? macro context
        </span>
      </div>
    ),
    []
  );

  return (
    <div className="container">
      <header className="header">
        <div>
          <div className="title">1969 ? A Cinematic Economic Snapshot</div>
          <div className="subtitle">
            Documentary-style visuals in dark teal and gold
          </div>
        </div>
        {headerRight}
      </header>

      <main className="scenes">
        {/* SCENE 1 */}
        <section className={`scene ${active === 0 ? "active" : ""}`}>
          <div className="scene-head">
            <div className="scene-name">{scenes[0].title}</div>
            <div className="overlay-note">Cinematic world map, soft grain</div>
          </div>
          <div className="scene-body">
            <div className="panel" style={{ position: "relative" }}>
              <WorldBackdrop />
            </div>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Context</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
                The late 1960s marked a pivotal shift in global economics: rising
                prices, tightening policy, and structural imbalances. We frame the
                world in luminous teal and gold to echo the era?s filmic tone.
              </p>
              <div className="kpi-grid">
                <div className="kpi">
                  <div className="label">Global Trade Growth</div>
                  <div className="value">~9% YoY</div>
                </div>
                <div className="kpi">
                  <div className="label">USD as Reserve</div>
                  <div className="value">Dominant</div>
                </div>
                <div className="kpi">
                  <div className="label">Commodity Prices</div>
                  <div className="value">Firming</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCENE 2 */}
        <section className={`scene ${active === 1 ? "active" : ""}`}>
          <div className="scene-head">
            <div className="scene-name">{scenes[1].title}</div>
            <div className="overlay-note">Glowing gold curve on teal field</div>
          </div>
          <div className="scene-body">
            <div className="panel">
              <InflationChart />
            </div>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Interpretation</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
                Inflation pressure built through the decade. The luminous curve
                accentuates the steady climb into 1969, setting the stage for
                policy reaction in rates.
              </p>
            </div>
          </div>
        </section>

        {/* SCENE 3 */}
        <section className={`scene ${active === 2 ? "active" : ""}`}>
          <div className="scene-head">
            <div className="scene-name">{scenes[2].title}</div>
            <div className="overlay-note">Teal and gold lines, elegant grid</div>
          </div>
          <div className="scene-body">
            <div className="panel">
              <InterestRateChart />
            </div>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Rate Dynamics</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
                Short-term and long-term yields responded to inflation and growth
                risks. The glow conveys heightened sensitivity in 1969?s
                tightening cycle.
              </p>
            </div>
          </div>
        </section>

        {/* SCENE 4 */}
        <section className={`scene ${active === 3 ? "active" : ""}`}>
          <div className="scene-head">
            <div className="scene-name">{scenes[3].title}</div>
            <div className="overlay-note">World context with regional figures</div>
          </div>
          <div className="scene-body">
            <div className="panel" style={{ position: "relative" }}>
              <WorldBackdrop subtle />
              <GDPRegions />
            </div>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Reading the Signals</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
                Growth moderation appeared uneven across regions. The teal-gold
                palette frames a cautious global mood.
              </p>
            </div>
          </div>
        </section>

        {/* SCENE 5 */}
        <section className={`scene ${active === 4 ? "active" : ""}`}>
          <div className="scene-head">
            <div className="scene-name">{scenes[4].title}</div>
            <div className="overlay-note">Retro documentary treatment</div>
          </div>
          <div className="scene-body">
            <div className="panel">
              <MoonImpact />
            </div>
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Spillovers</h3>
              <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
                NASA spending channeled into jobs, supply chains, and technology
                with lasting effects in semiconductors, materials, and
                computation.
              </p>
              <div className="kpi-grid">
                <div className="kpi">
                  <div className="label">Approx. NASA Outlays (1960s)</div>
                  <div className="value">$25B+</div>
                </div>
                <div className="kpi">
                  <div className="label">Jobs Supported</div>
                  <div className="value">Hundreds of Thousands</div>
                </div>
                <div className="kpi">
                  <div className="label">Tech Spillovers</div>
                  <div className="value">Avionics, ICs, Materials</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="subtitle">Use ?/? or K/J to navigate</div>
        <div className="nav">
          {scenes.map((s, i) => (
            <button
              key={s.id}
              className={`dot ${i === active ? "active" : ""}`}
              onClick={() => setActive(i)}
              aria-label={`Go to ${s.title}`}
            />
          ))}
        </div>
        <div>
          <button
            className="btn"
            onClick={() => setActive((a) => Math.max(0, a - 1))}
          >
            Prev
          </button>
          <span style={{ display: "inline-block", width: 8 }} />
          <button
            className="btn"
            onClick={() => setActive((a) => Math.min(total - 1, a + 1))}
          >
            Next
          </button>
        </div>
      </footer>
    </div>
  );
}

