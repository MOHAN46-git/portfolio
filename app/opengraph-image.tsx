import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const alt = `${profile.name} — ${profile.role}`;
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
          background: "#0E1014",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "#D8DCE2",
        }}
      >
        <div
          style={{
            width: "72px",
            height: "4px",
            background: "#8E3B3B",
            marginBottom: "32px",
          }}
        />
        <div
          style={{
            fontSize: 64,
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {profile.role}
        </div>
        <div
          style={{
            fontSize: 28,
            color: "#7C8492",
            marginTop: "24px",
            maxWidth: "820px",
          }}
        >
          {profile.pitch}
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#D8DCE2",
            marginTop: "48px",
          }}
        >
          {profile.name}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
