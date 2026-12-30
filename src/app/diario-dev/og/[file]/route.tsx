import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { diaryEntries, getEntry } from "@/data/diary";
import { diarySections } from "@/data/diary/sections";
import { BrandWaves } from "@/components/ui/BrandWaves";
import { diaryName } from "@/lib/diary";
import { monogramPath } from "@/lib/logo";

// One share image per entry, as <slug>.png. See og-image.png/route.tsx for why the
// file needs an extension.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return diaryEntries.map((entry) => ({ file: `${entry.slug}.png` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const entry = getEntry(file.replace(/\.png$/, ""));
  if (!entry) return new Response(null, { status: 404 });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0d0d11",
          position: "relative",
        }}
      >
        <BrandWaves
          variant="og"
          color="#dab061"
          width={1200}
          height={467}
          style={{ position: "absolute", right: 0, bottom: 0, opacity: 0.6 }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontSize: 30, color: "#dab061" }}>
            {diaryName}
          </div>
          <svg width="84" height="84" viewBox="0 0 64 64">
            <rect width="64" height="64" rx="14" fill="#dab061" />
            <path d={monogramPath} fill="#0d0d11" />
          </svg>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.12,
            letterSpacing: -2,
            color: "#f5f5f5",
            maxWidth: 1000,
          }}
        >
          {entry.title}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#c9c9c9" }}>
          {`${profile.name}  ·  ${diarySections[entry.section]}`}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
