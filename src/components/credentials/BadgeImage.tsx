"use client";

import Image from "next/image";
import { useState } from "react";
import type { Credential } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Credly badge art, with a monogram fallback if the image can't load. */
export function BadgeImage({ c, size, className }: { c: Credential; size: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (!c.image || failed) {
    const initials = c.issuer
      .split(/[\s,-]+/)
      .filter((w) => /^[A-Z]/.test(w))
      .slice(0, 2)
      .map((w) => w[0])
      .join("");
    return (
      <span
        className={cn("grid place-items-center rounded-full border-2 border-[#0b0910] bg-white font-pixel text-[#0b0910]", className)}
        style={{ width: size, height: size, fontSize: size / 3.2 }}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }
  return (
    <Image
      src={c.image}
      alt={`${c.name} badge`}
      width={size}
      height={size}
      className={cn("object-contain", className)}
      onError={() => setFailed(true)}
    />
  );
}
