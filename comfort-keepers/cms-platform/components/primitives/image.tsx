import NextImage from "next/image";
import clsx from "clsx";

type Ratio = "square" | "video" | "portrait" | "wide" | "free";
type Radius = "sm" | "md" | "lg" | "full" | "none";

const ratioClass: Record<Ratio, string> = {
  square: "aspect-square",
  video: "aspect-video",
  portrait: "aspect-[3/4]",
  wide: "aspect-[21/9]",
  free: "",
};

const radiusClass: Record<Radius, string> = {
  none: "",
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  full: "rounded-full",
};

export function Image({
  src,
  alt,
  ratio = "free",
  radius = "none",
  priority = false,
  fill = false,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  ratio?: Ratio;
  radius?: Radius;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div className={clsx("overflow-hidden", fill ? "absolute inset-0" : "relative w-full", ratioClass[ratio], radiusClass[radius], className)}>
      <NextImage
        src={src}
        alt={alt}
        fill={fill || ratio !== "free"}
        width={!fill && ratio === "free" ? 1200 : undefined}
        height={!fill && ratio === "free" ? 800 : undefined}
        sizes={sizes || "(max-width: 768px) 100vw, 1200px"}
        priority={priority}
        className={clsx(
          "object-cover",
          className?.includes("object-top") && "object-top",
          className?.includes("object-bottom") && "object-bottom",
          className?.includes("object-left") && "object-left",
          className?.includes("object-right") && "object-right",
          className?.includes("object-center") && "object-center"
        )}
      />
    </div>
  );
}
