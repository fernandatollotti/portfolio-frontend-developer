import Image from "next/image";
import { profile } from "@/data/profile";

/** The name as a signature. Set the height with `className`; the width follows. */
export function Signature({ className }: { className?: string }) {
  return (
    <Image
      src="/assinatura.svg"
      alt={profile.name}
      width={798}
      height={100}
      loading="eager"
      unoptimized
      className={className}
    />
  );
}
