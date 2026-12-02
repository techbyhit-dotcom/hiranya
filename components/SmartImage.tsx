import Image from "next/image";

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** aspect ratio as tailwind class, default 4/3 */
  ratioClass?: string;
  rounded?: string;
  /** hover zoom effect; disable for full-bleed hero backgrounds */
  zoom?: boolean;
}

export function SmartImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  ratioClass = "aspect-[4/3]",
  rounded = "rounded-2xl",
  zoom = true,
}: SmartImageProps) {
  if (!src) {
    return (
      <div
        className={`${ratioClass} ${rounded} flex items-center justify-center bg-cream text-charcoal/30 ${className}`}
        aria-label={alt}
      >
        <span className="text-xs">Hiranya Enterprises</span>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${ratioClass} ${rounded} bg-cream ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover${
          zoom ? " transition-transform duration-500 ease-out hover:scale-105" : ""
        }`}
      />
    </div>
  );
}
