import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Voyager — Explore the Space";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", alignItems: "center", justifyContent: "space-between", padding: "64px 76px", background: "#e9e6df", color: "#14130f", fontFamily: "Arial, sans-serif" }}>
        <div style={{ position: "absolute", inset: 20, border: "4px solid #14130f", borderRadius: 28, display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 730, zIndex: 2 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 26, letterSpacing: 7, fontWeight: 700 }}>
            <div style={{ width: 54, height: 54, border: "3px solid #14130f", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30 }}>✦</div>
            VOYAGER
          </div>
          <div style={{ marginTop: 54, fontSize: 26, fontWeight: 700, letterSpacing: 5, opacity: 0.62 }}>MISSION BRIEFING</div>
          <div style={{ marginTop: 10, fontSize: 92, lineHeight: 0.98, fontWeight: 900, letterSpacing: -4 }}>EXPLORE<br />THE SPACE</div>
          <div style={{ marginTop: 28, maxWidth: 650, fontSize: 25, lineHeight: 1.4 }}>Discover distant worlds and begin your journey through the stars.</div>
        </div>
        <div style={{ position: "absolute", right: 75, bottom: 22, width: 350, height: 510, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
          <div style={{ position: "absolute", right: -34, bottom: 0, width: 320, height: 250, borderRadius: "52% 48% 0 0", background: "#14130f" }} />
          <div style={{ position: "relative", width: 150, height: 270, marginBottom: 38, borderRadius: "48% 48% 25% 25%", background: "#f4f1e8", border: "8px solid #14130f", display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ position: "absolute", top: -82, width: 170, height: 170, borderRadius: "50%", background: "#f4f1e8", border: "8px solid #14130f", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 112, height: 112, borderRadius: "50%", background: "#14130f", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 58, height: 7, borderRadius: 8, background: "#f4f1e8" }} /></div>
            </div>
            <div style={{ marginTop: 102, width: 72, height: 58, borderRadius: 8, background: "#14130f", display: "flex", alignItems: "center", justifyContent: "center", color: "#f4f1e8", fontSize: 19 }}>✦</div>
          </div>
        </div>
        <div style={{ position: "absolute", top: 72, right: 405, fontSize: 30, color: "#14130f" }}>✦</div>
        <div style={{ position: "absolute", bottom: 104, left: 730, fontSize: 24, color: "#14130f" }}>✧</div>
      </div>
    ),
    { ...size }
  );
}
