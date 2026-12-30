import { DiaryPhoto } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Stock photo toned with the brand gold, so photos from different authors look like one
 * set. `reveal` brings the original colors back when the parent `.group` is hovered.
 */
export function DiaryPicture({
  photo,
  sizes,
  priority = false,
  reveal = false,
  decorative = false,
  className,
}: {
  photo: DiaryPhoto;
  sizes: string;
  priority?: boolean;
  reveal?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  const src = `/images/diario/${photo.file}`;

  return (
    <span className={cn("diary-photo block overflow-hidden", reveal && "diary-photo-reveal", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- static export: next/image can't generate the srcset */}
      <img
        src={`${src}-1600.webp`}
        srcSet={[800, 1200, 1600].map((width) => `${src}-${width}.webp ${width}w`).join(", ")}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={decorative ? "" : photo.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        className="h-full w-full object-cover"
      />
    </span>
  );
}
