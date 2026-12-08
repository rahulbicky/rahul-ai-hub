import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#080808",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(255, 121, 0, 0.22), transparent 45%), radial-gradient(circle at 15% 85%, rgba(255, 121, 0, 0.14), transparent 45%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "12px",
              border: "2px solid #FF7900",
              backgroundColor: "rgba(255, 121, 0, 0.12)",
              color: "#FF7900",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
            }}
          >
            RK
          </div>
          <span
            style={{
              fontSize: "20px",
              color: "#FF7900",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            AI / ML • NLP • Cloud
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "76px",
              fontWeight: 700,
              lineHeight: 1.05,
              gap: "18px",
            }}
          >
            <span>Rahul</span>
            <span style={{ color: "#FF7900" }}>Kumar</span>
          </div>
          <div style={{ fontSize: "34px", color: "#E5E7EB", fontWeight: 500 }}>
            AI/ML Engineer &amp; Research Enthusiast
          </div>
          <div style={{ fontSize: "22px", color: "#9CA3AF", maxWidth: "880px" }}>
            M.Sc. in Artificial Intelligence &amp; Machine Learning at IIIT
            Lucknow • Building intelligent applications &amp; cloud AI systems.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#9CA3AF",
          }}
        >
          <span>FutureBox • Multi AI Research Assistant • ManasBot</span>
          <span style={{ color: "#FF7900" }}>Ask Rahul AI</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
