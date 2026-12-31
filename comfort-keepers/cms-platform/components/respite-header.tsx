"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function RespiteHeader({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    const root = document.documentElement;
    const measure = () => root.style.setProperty("--respite-anchor-offset", `${header.offsetHeight + 16}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--respite-anchor-offset");
    };
  }, []);
  return <header ref={ref} className="sticky top-0 z-50 border-b border-[#dfd4ef] bg-[#fcfaff] text-[#251739]">{children}</header>;
}
