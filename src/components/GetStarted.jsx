/* ─── GET STARTED ────────────────────────────────────────────────────────── */
export default function GetStarted() {
  return (
    <section id="get-started" style={{ background: "#fff", padding: "8px 5% 40px" }}>
      <div style={{
        maxWidth: "1280px", margin: "0 auto",
        background: "#4361ee", borderRadius: "20px",
        padding: "clamp(44px,6vw,76px) 24px", textAlign: "center",
      }}>
        <h2 style={{ color: "#fff", fontWeight: 800, fontSize: "clamp(1.4rem,3vw,2rem)", marginBottom: "16px" }}>
          Get started with Homyz
        </h2>
        <p style={{ color: "rgba(255,255,255,0.72)", fontSize: "15px", lineHeight: 1.7, marginBottom: "32px" }}>
          Subscribe and find super attractive price quotes from us.<br />
          Find your residence soon
        </p>
        <button className="cta-btn">Get Started</button>
      </div>
    </section>
  );
}