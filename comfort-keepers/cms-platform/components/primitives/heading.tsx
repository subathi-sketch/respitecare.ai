import type { ReactNode, JSX, CSSProperties } from "react";
import clsx from "clsx";

type HeadingLevel = 1 | 2 | 3 | 4;
type HeadingSize = "display" | "xl" | "lg" | "md" | "sm" | "xs";
type HeadingWeight = "regular" | "medium" | "bold";
type HeadingColor = "text" | "primary" | "muted" | "inverse";
type HeadingAlign = "left" | "center" | "right";

const sizeClass: Record<HeadingSize, string> = {
  display: "text-display leading-tight",
  xl: "text-h1 leading-tight",
  lg: "text-h2 leading-snug",
  md: "text-h3 leading-snug",
  sm: "text-h4 leading-normal",
  xs: "text-xs leading-normal",
};

const weightClass: Record<HeadingWeight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  bold: "font-bold",
};

const colorClass: Record<HeadingColor, string> = {
  text: "text-text",
  primary: "text-primary",
  muted: "text-text-muted",
  inverse: "text-primary-fg",
};

const alignClass: Record<HeadingAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function Heading({
  level = 1,
  size = "lg",
  weight = "bold",
  color = "text",
  align = "left",
  style,
  className,
  children,
}: {
  level?: HeadingLevel;
  size?: HeadingSize;
  weight?: HeadingWeight;
  color?: HeadingColor;
  align?: HeadingAlign;
  style?: CSSProperties;
  className?: string;
  children: ReactNode;
}) {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;
  return (
    <Tag
      style={style}
      className={clsx(
        "font-display tracking-tight",
        sizeClass[size],
        weightClass[weight],
        colorClass[color],
        alignClass[align],
        className
      )}
    >
      {children}
    </Tag>
  );
}
