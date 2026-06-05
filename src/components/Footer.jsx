/* ─── FOOTER ─────────────────────────────────────────────────────────────── */
export default function Footer() {
  return (
    <footer style={{ background: "#fff", borderTop: "1.5px solid #f3f4f6", padding: "52px 5% 28px" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "40px" }}>
        <div style={{ maxWidth: "260px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", marginBottom: "14px" }}>
            <span style={{ color: "#3d5af1", fontWeight: 800, fontSize: "1.5rem", lineHeight: 1 }}>Homyz</span>
            <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#f97316", marginLeft: "3px", marginBottom: "2px" }} />
          </div>
          <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: 1.75 }}>
            Our vision is to make all people the best place to live for them.
          </p>
        </div>

        <div>
          <h4 style={{ color: "#1a2340", fontWeight: 800, fontSize: "1.3rem", marginBottom: "8px" }}>Information</h4>
          <p style={{ color: "#9ca3af", fontSize: "14px", marginBottom: "20px" }}>145 New York, FL 5467, USA</p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "28px" }}>
            {["Property","Services","Product","About Us"].map(l => (
              <button key={l} style={{ color: "#1a2340", fontWeight: 700, fontSize: "14px", background: "none", border: "none", cursor: "pointer", fontFamily: "inherit", transition: "color .2s" }}
                onMouseEnter={e => e.currentTarget.style.color="#3d5af1"}
                onMouseLeave={e => e.currentTarget.style.color="#1a2340"}
              >{l}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1280px", margin: "40px auto 0", paddingTop: "20px", borderTop: "1px solid #f3f4f6", textAlign: "center", color: "#c4c4c4", fontSize: "12px" }}>
        © 2024 Homyz. All rights reserved.
      </div>
    </footer>
  );
}