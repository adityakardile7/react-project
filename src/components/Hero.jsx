import ArchImage from "./ArchImage";
import { Pin } from "./Icons";

/* ─── HERO ───────────────────────────────────────────────────────────────── */
export default function Hero() {
  return (
    <section id="hero" style={{ background: "#111111", minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      <div style={{
        position: "absolute", left: "-80px", top: "25%",
        width: "480px", height: "480px",
        background: "radial-gradient(circle, rgba(255,255,255,0.055) 0%, transparent 68%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      <div style={{
        position: "relative", zIndex: 10, maxWidth: "1280px",
        margin: "0 auto", padding: "112px 5% 64px",
        display: "flex", flexWrap: "wrap", alignItems: "center",
        gap: "48px", minHeight: "100vh",
      }}>
        {/* LEFT */}
        <div style={{ flex: "1 1 340px" }}>
          <div style={{ marginBottom: "24px" }}>
            <div style={{ position: "relative", display: "inline-block" }}>
              <h1 style={{ fontSize: "clamp(2.8rem,6.5vw,5rem)", fontWeight: 900, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.02em" }}>
                Discover
              </h1>
              <span style={{
                position: "absolute", top: "4px", right: "-14px",
                width: "44px", height: "44px", borderRadius: "50%", background: "#f97316",
              }} />
            </div>
            <h1 style={{ fontSize: "clamp(2.8rem,6.5vw,5rem)", fontWeight: 900, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.02em" }}>
              Most Suitable
            </h1>
            <h1 style={{ fontSize: "clamp(2.8rem,6.5vw,5rem)", fontWeight: 900, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.02em" }}>
              Property
            </h1>
          </div>

          <p style={{ color: "#9ca3af", fontSize: "15px", lineHeight: 1.75, marginBottom: "32px", maxWidth: "420px" }}>
            Find a variety of properties that suit you very easily<br />
            Forget all difficulties in finding a residence for you
          </p>

          {/* Search bar */}
          <div style={{
            display: "flex", alignItems: "center", background: "#fff",
            borderRadius: "10px", maxWidth: "390px", overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.28)",
          }}>
            <span style={{ padding: "0 10px 0 16px", display: "flex", alignItems: "center" }}><Pin /></span>
            <input type="text" placeholder="Search location..."
              style={{ flex: 1, padding: "14px 8px", fontSize: "14px", color: "#374151", outline: "none", border: "none", minWidth: 0, fontFamily: "inherit" }}
            />
            <button className="search-btn">Search</button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "clamp(20px,4vw,44px)", marginTop: "48px", flexWrap: "wrap" }}>
            {[["9,000","Premium Product"],["2,000","Happy Customer"],["28","Awards Winning"]].map(([n,l]) => (
              <div key={l}>
                <p style={{ color: "#fff", fontSize: "clamp(1.35rem,2.8vw,1.85rem)", fontWeight: 700 }}>
                  {n} <span style={{ color: "#f97316" }}>+</span>
                </p>
                <p style={{ color: "#9ca3af", fontSize: "13px", marginTop: "4px" }}>{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — arch image */}
        <div style={{ flex: "1 1 260px", display: "flex", justifyContent: "center" }}>
          <ArchImage
            src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=85"
            alt="Modern high-rise building" size="hero"
          />
        </div>
      </div>
    </section>
  );
}