import Image from "next/image";
import type { ReactNode } from "react";

interface LivingIllustrationProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  // Reserved for future seasonal/animated overlays (falling leaves, birds,
  // fireflies, drifting blossoms, warm window lighting) — not implemented
  // yet. Rendered absolutely positioned over the artwork once they exist,
  // so this is just the slot for them.
  children?: ReactNode;
}

// A transparent-background line-art illustration meant to read as printed
// directly on the page — no card, border, or shadow, just the art against
// the paper. Dark mode doesn't swap in a second hand-recolored asset: it
// hides the raster and reveals a same-shape CSS mask filled with the dark
// palette's lighter sage (see .living-illustration-mask in globals.css),
// so the artwork recolors instead of being crudely inverted.
export function LivingIllustration({
  src,
  alt,
  width,
  height,
  className = "",
  priority,
  children,
}: LivingIllustrationProps) {
  return (
    <div className={`living-illustration relative ${className}`} role="img" aria-label={alt}>
      <Image
        src={src}
        alt=""
        width={width}
        height={height}
        priority={priority}
        className="living-illustration-image block h-auto w-full"
      />
      <div
        className="living-illustration-mask absolute inset-0"
        style={{ maskImage: `url(${src})`, WebkitMaskImage: `url(${src})` }}
        aria-hidden="true"
      />
      {children}
    </div>
  );
}
