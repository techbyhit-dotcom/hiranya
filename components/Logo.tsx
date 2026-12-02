import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";

export function Logo({
  light = false,
  compact = false,
  priority = true,
}: {
  light?: boolean;
  compact?: boolean;
  priority?: boolean;
}) {
  return (
    <Link
      href="/"
      className="group flex items-center overflow-visible"
      aria-label={`${siteConfig.name} home`}
    >
      <Image
        src="/logo.png"
        alt={`${siteConfig.name} — Quality, Trust, Growth`}
        width={1024}
        height={300}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        unoptimized
        sizes="(max-width: 1024px) 280px, 420px"
        style={{
          display: "block",
          width: "auto",
          objectFit: "contain",
          objectPosition: "left center",
          maxWidth: "100%",
        }}
        className={
          compact
            ? "h-[48px] max-w-[220px]"
            : light
              ? "h-[56px] max-w-[280px] rounded-md bg-white px-2 py-1 sm:h-[65px] sm:max-w-[320px]"
              : "h-[65px] max-w-[280px] sm:h-[75px] sm:max-w-[340px] lg:h-[85px] lg:max-w-[420px]"
        }
      />
    </Link>
  );
}
