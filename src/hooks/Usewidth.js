import { useState, useEffect } from "react";

/* ─── WINDOW WIDTH HOOK ──────────────────────────────────────────────────── */
export function useWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1280);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}