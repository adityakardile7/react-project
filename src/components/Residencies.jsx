import { useState } from "react";
import PropertyCard from "./PropertyCard";
import { useWidth } from "../hooks/useWidth";
import { properties } from "../data/data";

/* ─── RESIDENCIES ────────────────────────────────────────────────────────── */
export default function Residencies() {
  const [idx, setIdx] = useState(0);
  const vw = useWidth();
  const per = vw < 640 ? 1 : vw < 1024 ? 2 : 4;
  const max = properties.length - per;
  const isMobile = vw < 640;

  return (
    <section id="residencies" style={{ background: "#fff", padding: "72px 5%" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <p style={{ color: "#f97316", fontWeight: 600, fontSize: "14px", marginBottom: "4px", textAlign: isMobile ? "center" : "left" }}>
          Best Choices
        </p>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "40px" }}>
          <h2 style={{ color: "#1a2340", fontWeight: 800, fontSize: "clamp(1.5rem,3vw,2.2rem)", flex: 1, textAlign: isMobile ? "center" : "left" }}>
            Popular Residencies
          </h2>
          {!isMobile && (
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="arrow-btn" onClick={() => setIdx(v => Math.max(0,v-1))} disabled={idx===0}>‹</button>
              <button className="arrow-btn" onClick={() => setIdx(v => Math.min(max,v+1))} disabled={idx>=max}>›</button>
            </div>
          )}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: `repeat(${per},1fr)`, gap: "24px" }}>
          {properties.slice(idx, idx+per).map(p => <PropertyCard key={p.id} p={p} />)}
        </div>

        {isMobile && (
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "28px" }}>
            <button className="arrow-btn" onClick={() => setIdx(v => Math.max(0,v-1))} disabled={idx===0}>‹</button>
            <button className="arrow-btn" onClick={() => setIdx(v => Math.min(max,v+1))} disabled={idx>=max}>›</button>
          </div>
        )}
      </div>
    </section>
  );
}