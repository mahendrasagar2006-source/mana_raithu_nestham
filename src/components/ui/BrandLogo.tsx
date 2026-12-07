"use client";

import Image from "next/image";
import { Sprout } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  alt: string;
  priority?: boolean;
  className?: string;
}

/**
 * Site logo mark. Always renders the uploaded logo from /public so every
 * brand placement stays in sync. Falls back to the sprout glyph only if the
 * image cannot be loaded.
 */
export function BrandLogo({ alt, priority, className }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <Sprout className={cn("size-5", className)} aria-hidden />;
  }

  return (
    <Image
      src="/logo.png.png"
      alt={alt}
      width={96}
      height={96}
      priority={priority}
      onError={() => setFailed(true)}
      className={cn("h-full w-full object-contain", className)}
    />
  );
}
