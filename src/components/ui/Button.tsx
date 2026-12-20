import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2 px-5 py-3 font-pixel text-xs uppercase tracking-wider transition-all duration-150 focus-visible:outline-2 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-violet-fill text-white border-2 border-violet-fill shadow-[4px_4px_0_0_var(--color-lavender)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-lavender)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_0_var(--color-lavender)]",
  outline:
    "border-2 border-paper/80 text-paper hover:border-lavender hover:text-lavender hover:bg-violet/10",
  ghost: "text-mute hover:text-lavender px-2",
};

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  download?: boolean;
  ariaLabel?: string;
}

/** Link styled as a pixel button. External links open in a new tab. */
export function ButtonLink({ href, children, variant = "primary", className, download, ariaLabel }: ButtonLinkProps) {
  const cls = cn(base, variants[variant], className);
  if (isExternal(href) || download || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        className={cls}
        aria-label={ariaLabel}
        download={download || undefined}
        {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return <button className={cn(base, variants[variant], className)} {...props} />;
}
