import ArchImage from "./ArchImage";
import { contactCards } from "../data/data";

/* ─── CONTACT ────────────────────────────────────────────────────────────── */
export default function Contact() {
  return (
    <section id="contact" style={{ background: "#fff", padding: "72px 5%" }}>
      <div style={{ maxWidth: "1280px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "64px" }}>
        <div style={{ flex: "1 1 320px" }}>
          <p style={{ color: "#f97316", fontWeight: 600, fontSize: "14px", marginBottom: "4px" }}>Our Contact Us</p>
          <h2 style={{ color: "#1a2340", fontWeight: 800, fontSize: "clamp(1.5rem,3vw,2.2rem)", marginBottom: "12px" }}>
            Easy to contact us
          </h2>
          <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: 1.8, marginBottom: "32px", maxWidth: "420px" }}>
            We always ready to help by providing the best services for you. We believe a good
            place to live can make your life better
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {contactCards.map(c => (
              <div key={c.title} className="contact-card">
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <span style={{ width: "40px", height: "40px", background: "#eef0ff", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {c.icon}
                  </span>
                  <div>
                    <p style={{ fontWeight: 700, color: "#1a2340", fontSize: "15px", marginBottom: "2px" }}>{c.title}</p>
                    <p style={{ color: "#9ca3af", fontSize: "13px" }}>{c.number}</p>
                  </div>
                </div>
                <button style={{
                  width: "100%", background: "#eef0ff", border: "none",
                  borderRadius: "10px", padding: "10px 0", color: "#3d5af1",
                  fontWeight: 700, fontSize: "13px", cursor: "pointer",
                  transition: "background .2s", fontFamily: "inherit",
                }}
                  onMouseEnter={e => e.currentTarget.style.background = "#dde1ff"}
                  onMouseLeave={e => e.currentTarget.style.background = "#eef0ff"}
                >
                  {c.action}
                </button>
              </div>
            ))}
          </div>
        </div>

        <ArchImage
          src="https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=600&q=85"
          alt="Modern architectural home" size="md"
        />
      </div>
    </section>
  );
}