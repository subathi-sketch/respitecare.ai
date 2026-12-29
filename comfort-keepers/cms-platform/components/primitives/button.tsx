"use client";

import type { ReactNode, MouseEventHandler, CSSProperties } from "react";
import Link from "next/link";
import clsx from "clsx";

export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const sizeClass: Record<ButtonSize, string> = {
  sm: "px-md py-sm text-body-sm",
  md: "px-lg py-sm text-body-md",
  lg: "px-xl py-md text-body-lg",
};

const variantStyle = (variant: ButtonVariant) => ({
  backgroundColor: variant === "solid" 
    ? `var(--brand-button-solid-bg, var(--color-primary))` 
    : variant === "outline" 
      ? "transparent" 
      : "transparent",
  color: variant === "solid" 
    ? `var(--brand-button-solid-text, white)` 
    : variant === "outline" 
      ? `var(--color-primary)` 
      : `var(--color-text)`,
});

export type ButtonRadius = "sm" | "md" | "lg" | "xl" | "full" | "none";

const radiusClass: Record<ButtonRadius, string> = {
  none: "rounded-none",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

export function Button({
  variant = "solid",
  size = "md",
  radius = "md",
  href,
  onClick,
  className,
  style,
  children,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: ButtonRadius;
  href?: string;
  onClick?: MouseEventHandler;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const cls = clsx(
    "inline-flex items-center justify-center font-bold transition-all duration-300 active:scale-95 hover:shadow-lg hover:-translate-y-0.5 hover:brightness-110",
    sizeClass[size],
    radiusClass[radius],
    variant === "outline" && "border border-current",
    className
  );
  const mergedStyle = { ...variantStyle(variant), ...style };

  // Special handling for anchor links to ensure they scroll even if the hash is already set
  if (href?.startsWith("#")) {
    const handleAnchorClick = (e: React.MouseEvent) => {
      e.preventDefault();
      const targetId = href.replace("#", "");
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        // Update URL hash without jumping
        window.history.pushState(null, "", href);
      }
      if (onClick) onClick(e as any);
    };

    return (
      <a href={href} onClick={handleAnchorClick} className={cls} style={mergedStyle}>
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={cls} style={mergedStyle}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls} style={mergedStyle}>
      {children}
    </button>
  );
}
