import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { BrandWaves, CodeSymbol } from "@/components/ui/BrandWaves";
import { monogramPath } from "@/lib/logo";

// A route named *.png (instead of the opengraph-image convention) so the static
// export emits a file with an extension — static hosts serve extensionless files
// as application/octet-stream, which social networks reject as a preview image.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0d0d11",
          position: "relative",
        }}
      >
        <BrandWaves
          variant="og"
          color="#dab061"
          width={1200}
          height={467}
          style={{ position: "absolute", right: 0, bottom: 0 }}
        />
        <CodeSymbol
          color="#dab061"
          width={190}
          height={130}
          style={{ position: "absolute", top: 90, right: 290, opacity: 0.25 }}
        />
        <svg
          width="150"
          height="150"
          viewBox="0 0 64 64"
          style={{ position: "absolute", top: 80, right: 90 }}
        >
          <rect width="64" height="64" rx="14" fill="#dab061" />
          <path d={monogramPath} fill="#0d0d11" />
        </svg>
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: 6,
            color: "#dab061",
            fontWeight: 600,
          }}
        >
          {profile.tagline.toUpperCase()}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 76,
            fontWeight: 700,
            color: "#f5f5f5",
          }}
        >
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 28,
            color: "#a5a5a5",
            maxWidth: 820,
          }}
        >
          {profile.seoDescription}
        </div>
      </div>
    ),
    { ...size }
  );
}
