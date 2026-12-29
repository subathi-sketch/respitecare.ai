import type { ReactNode } from "react";
import clsx from "clsx";

type GridCols = "1" | "2" | "3" | "4";
type GridGap = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";
type GridAlign = "start" | "center" | "end" | "stretch";

const colsClass: Record<GridCols, string> = {
  "1": "grid-cols-1",
  "2": "grid-cols-1 sm:grid-cols-2",
  "3": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  "4": "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

const gapClass: Record<GridGap, string> = {
  xs: "gap-xs",
  sm: "gap-sm",
  md: "gap-md",
  lg: "gap-lg",
  xl: "gap-xl",
  "2xl": "gap-2xl",
};

const alignClass: Record<GridAlign, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
};

export function Grid({
  columns = "3",
  gap = "md",
  align = "stretch",
  className,
  children,
}: {
  columns?: GridCols;
  gap?: GridGap;
  align?: GridAlign;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={clsx("grid w-full", colsClass[columns], gapClass[gap], alignClass[align], className)}>
      {children}
    </div>
  );
}
