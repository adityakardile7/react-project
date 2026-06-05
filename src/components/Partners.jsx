/* ─── PARTNERS ───────────────────────────────────────────────────────────── */
export default function Partners() {
  return (
    <section style={{ background: "#fff", borderBottom: "1px solid #f3f4f6", padding: "36px 5%" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "32px", alignItems: "center", justifyItems: "center" }}>
        {["PROLOGIS.","AMERICAN TOWER®","EQUINIX","DIGITAL REALTY"].map(l => (
          <span key={l} style={{ color: "#b0b7c3", fontWeight: 700, fontSize: "clamp(10px,1.5vw,14px)", letterSpacing: "0.12em", textAlign: "center", transition: "color .2s", cursor: "default" }}
            onMouseEnter={e => e.currentTarget.style.color = "#6b7280"}
            onMouseLeave={e => e.currentTarget.style.color = "#b0b7c3"}
          >
            {l}
          </span>
        ))}
      </div>
    </section>
  );
}