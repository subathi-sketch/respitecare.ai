import type { ReactNode } from "react";
import clsx from "clsx";

type ContainerSize = "sm" | "md" | "lg" | "xl";
type ContainerPadX = "none" | "md" | "lg";

const sizeClass: Record<ContainerSize, string> = {
  sm: "max-w-[42rem]",
  md: "max-w-[56rem]",
  lg: "max-w-(--container-lg)",
  xl: "max-w-(--container-xl)",
};

const padXClass: Record<ContainerPadX, string> = {
  none: "",
  md: "px-md",
  lg: "px-lg",
};

export function Container({
  size = "lg",
  padX = "lg",
  className,
  children,
}: {
  size?: ContainerSize;
  padX?: ContainerPadX;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={clsx("mx-auto w-full", sizeClass[size], padXClass[padX], className)}>
      {children}
    </div>
  );
}
