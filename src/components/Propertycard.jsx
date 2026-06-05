import { useState } from "react";
import { HeartIcon, BedIcon, BathIcon, AreaIcon } from "./Icons";

/* ─── PROPERTY CARD ──────────────────────────────────────────────────────── */
export default function PropertyCard({ p }) {
  const [wished, setWished] = useState(false);

  return (
    <div className="card-hover">
      {/* Image wrapper */}
      <div style={{ position: "relative", overflow: "hidden", borderRadius: "16px 16px 0 0" }}>
        <img src={p.img} alt={p.name} className="card-img" />
        <div className="card-overlay" />

        {/* Tag badge — top left, appears on hover */}
        <span className="card-badge">{p.tag}</span>

        {/* Wishlist button — top right */}
        <button className="card-wishlist" onClick={e => { e.stopPropagation(); setWished(w => !w); }}>
          <HeartIcon filled={wished} />
        </button>

        {/* View Details button — slides up from bottom on hover */}
        <button className="card-view-btn">View Details →</button>
      </div>

      {/* Card body */}
      <div style={{ padding: "16px 18px 20px" }}>
        <p style={{ color: "#f97316", fontWeight: 700, fontSize: "17px", marginBottom: "5px" }}>{p.price}</p>
        <h3 style={{ color: "#1a2340", fontWeight: 800, fontSize: "clamp(0.95rem,1.8vw,1.1rem)", lineHeight: 1.3, marginBottom: "6px" }}>
          {p.name}
        </h3>
        <p style={{ color: "#9ca3af", fontSize: "12.5px", lineHeight: 1.55, marginBottom: "14px" }}>{p.address}</p>

        {/* Stats row */}
        <div style={{ display: "flex", gap: "16px", borderTop: "1px solid #f3f4f6", paddingTop: "12px" }}>
          {[
            { icon: <BedIcon />, val: `${p.beds} Beds` },
            { icon: <BathIcon />, val: `${p.baths} Baths` },
            { icon: <AreaIcon />, val: p.area },
          ].map(s => (
            <div key={s.val} style={{ display: "flex", alignItems: "center", gap: "5px" }}>
              {s.icon}
              <span style={{ color: "#6b7280", fontSize: "12px", fontWeight: 500 }}>{s.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}