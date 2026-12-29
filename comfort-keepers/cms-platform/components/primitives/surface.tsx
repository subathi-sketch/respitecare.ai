import type { ReactNode } from "react";
import clsx from "clsx";

type SurfaceVariant = "default" | "muted" | "inverse" | "primary";
type SurfaceRadius = "sm" | "md" | "lg" | "xl" | "2xl" | "none";
type SurfacePad = "none" | "sm" | "md" | "lg" | "xl" | "2xl";

const variantClass: Record<SurfaceVariant, string> = {
  default: "bg-background text-text",
  muted: "bg-surface-muted text-text",
  inverse: "bg-text text-primary-fg",
  primary: "bg-primary text-primary-fg",
};

const radiusClass: Record<SurfaceRadius, string> = {
  none: "",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  "2xl": "rounded-2xl",
};

const padClass: Record<SurfacePad, string> = {
  none: "",
  sm: "p-sm",
  md: "p-md",
  lg: "py-md px-md md:p-lg",
  xl: "py-md px-md md:p-xl",
  "2xl": "py-lg px-0 md:py-2xl md:px-2xl",
};

export function Surface({
  variant = "default",
  radius = "none",
  pad = "none",
  border = false,
  className,
  id,
  children,
}: {
  variant?: SurfaceVariant;
  radius?: SurfaceRadius;
  pad?: SurfacePad;
  border?: boolean;
  className?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className={clsx(
        variantClass[variant],
        radiusClass[radius],
        padClass[pad],
        border && "border border-border",
        className
      )}
    >
      {children}
    </div>
  );
}
