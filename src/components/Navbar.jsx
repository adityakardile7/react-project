import { useState } from "react";
import { MenuIcon, CloseIcon } from "./Icons";

/* ─── NAVBAR ─────────────────────────────────────────────────────────────── */
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Residencies", "Our Value", "Contact Us", "Get Started"];
  const ids = {
    "Residencies": "residencies",
    "Our Value": "our-value",
    "Contact Us": "contact",
    "Get Started": "get-started",
  };

  const go = (l) => {
    document.getElementById(ids[l])?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 50, padding: "20px 5% 0" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <span style={{ color: "#fff", fontWeight: 800, fontSize: "1.5rem", lineHeight: 1 }}>Homyz</span>
          <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#3b82f6", marginLeft: "3px", marginBottom: "3px", flexShrink: 0 }} />
        </div>

        {/* Desktop links */}
        <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "36px" }}>
          {links.map(l => (
            <button key={l} className="nav-link" onClick={() => go(l)}>{l}</button>
          ))}
          <button onClick={() => go("Contact Us")} style={{
            background: "#3d5af1", color: "#fff", padding: "10px 24px",
            borderRadius: "8px", fontSize: "14px", fontWeight: 700,
            border: "none", cursor: "pointer", transition: "opacity .2s",
          }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.88"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            Contact
          </button>
        </div>

        {/* Mobile burger */}
        <button style={{ display: "none", background: "none", border: "none", cursor: "pointer" }}
          className="mobile-burger" onClick={() => setOpen(o => !o)}>
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div style={{
          marginTop: "12px", borderRadius: "16px",
          background: "rgba(17,17,17,0.97)", padding: "24px 20px",
          display: "flex", flexDirection: "column", gap: "20px",
          backdropFilter: "blur(8px)",
        }}>
          {links.map(l => (
            <button key={l} className="nav-link" style={{ fontSize: "16px", textAlign: "left" }} onClick={() => go(l)}>{l}</button>
          ))}
          <button onClick={() => go("Contact Us")} style={{
            background: "#3d5af1", color: "#fff", padding: "12px",
            borderRadius: "8px", fontSize: "14px", fontWeight: 700,
            border: "none", cursor: "pointer",
          }}>
            Contact
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-burger { display: block !important; }
        }
      `}</style>
    </nav>
  );
}