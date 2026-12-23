import { ImageResponse } from "next/og";
import { monogramPath } from "@/lib/logo";

// Served as /apple-touch-icon.png (with extension, like og-image.png) — the icon iOS
// uses when the site is saved to the home screen.
export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#dab061",
        }}
      >
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path d={monogramPath} fill="#0d0d11" />
        </svg>
      </div>
    ),
    { width: 180, height: 180 }
  );
}
