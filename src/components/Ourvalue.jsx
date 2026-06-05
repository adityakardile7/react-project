import { useState } from "react";
import ArchImage from "./ArchImage";
import { ChevDown, ChevUp } from "./Icons";
import { values } from "../data/data";

/* ─── OUR VALUE ──────────────────────────────────────────────────────────── */
export default function OurValue() {
  const [openId, setOpenId] = useState(1);

  return (
    <section id="our-value" style={{ background: "#fff", padding: "72px 5%" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "64px" }}>
        <ArchImage
          src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=85"
          alt="Luxury property interior" size="md"
        />
        <div style={{ flex: "1 1 320px" }}>
          <p style={{ color: "#f97316", fontWeight: 600, fontSize: "14px", marginBottom: "4px" }}>Our Value</p>
          <h2 style={{ color: "#1a2340", fontWeight: 800, fontSize: "clamp(1.5rem,3vw,2.2rem)", marginBottom: "12px" }}>
            Value We Give to You
          </h2>
          <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: 1.8, marginBottom: "32px", maxWidth: "460px" }}>
            We always ready to help by providing the best services for you.<br />
            We believe a good place to live can make your life better
          </p>

          {values.map(v => (
            <div key={v.id} className="accordion-row">
              <button onClick={() => setOpenId(openId===v.id?null:v.id)} style={{
                width: "100%", display: "flex", alignItems: "center", gap: "14px",
                padding: "16px 18px", background: "#fff", cursor: "pointer",
                border: "none", textAlign: "left", fontFamily: "inherit",
              }}>
                <span style={{ width: "36px", height: "36px", background: "#eef0ff", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {v.icon}
                </span>
                <span style={{ flex: 1, fontWeight: 700, color: "#1a2340", fontSize: "clamp(13px,1.4vw,15px)" }}>{v.title}</span>
                <span style={{ width: "30px", height: "30px", background: "#eef0ff", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {openId===v.id ? <ChevUp /> : <ChevDown />}
                </span>
              </button>
              {openId===v.id && (
                <div style={{ padding: "14px 18px 18px", borderTop: "1.5px solid #f3f4f6", background: "#fafbff", color: "#9ca3af", fontSize: "14px", lineHeight: 1.8 }}>
                  {v.detail}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}