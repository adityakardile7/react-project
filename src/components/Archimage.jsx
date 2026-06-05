/* ─── ARCH IMAGE ─────────────────────────────────────────────────────────── */
export default function ArchImage({ src, alt, size = "md" }) {
  const w = { sm: "224px", md: "300px", hero: "clamp(240px,38vw,430px)" }[size];
  return (
    <div style={{
      width: w, flexShrink: 0,
      aspectRatio: "3/4", overflow: "hidden",
      borderRadius: "50% 50% 16px 16px / 52% 52% 14px 14px",
      boxShadow: "0 20px 56px rgba(0,0,0,0.18)",
    }}>
      <img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
    </div>
  );
}