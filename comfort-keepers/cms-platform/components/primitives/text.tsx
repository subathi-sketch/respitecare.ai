import type { ReactNode, ElementType, CSSProperties } from "react";
import clsx from "clsx";

type TextSize = "lg" | "md" | "sm" | "xs";
type TextWeight = "regular" | "medium" | "bold";
type TextColor = "text" | "primary" | "muted" | "inverse";
type TextAs = "p" | "span" | "div";

const sizeClass: Record<TextSize, string> = {
  lg: "text-body-lg leading-relaxed",
  md: "text-body-md leading-relaxed",
  sm: "text-body-sm leading-normal",
  xs: "text-xs leading-normal",
};

const weightClass: Record<TextWeight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  bold: "font-bold",
};

const colorClass: Record<TextColor, string> = {
  text: "text-text",
  primary: "text-primary",
  muted: "text-text-muted",
  inverse: "text-primary-fg",
};

export function Text({
  as = "p",
  size = "md",
  weight = "regular",
  color = "text",
  style,
  className,
  children,
}: {
  as?: TextAs;
  size?: TextSize;
  weight?: TextWeight;
  color?: TextColor;
  style?: CSSProperties;
  className?: string;
  children: ReactNode;
}) {
  const Tag = as as ElementType;
  return (
    <Tag className={clsx(sizeClass[size], weightClass[weight], colorClass[color], className)} style={style}>
      {children}
    </Tag>
  );
}
