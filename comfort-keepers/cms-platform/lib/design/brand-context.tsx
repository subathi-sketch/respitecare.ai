"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Brand } from "../tenant/resolve-brand";

/**
 * Slim brand projection passed across the server/client boundary. Excludes
 * the heavy WYSIWYG bodies (`legal.privacyBody`, `legal.termsBody`,
 * ~25KB each) which are only needed inside the server-rendered legal page
 * templates.
 *
 * The slimming MUST happen on the server side before the prop crosses into
 * BrandProvider — React serializes props at the client boundary. The server
 * layout builds a `ClientBrand` inline and passes it here. Don't export the
 * builder from this "use client" module — it'd be unreachable from the
 * server tree.
 */
export type ClientBrand = Omit<Brand, "legal"> & {
  legal: Omit<Brand["legal"], "privacyBody" | "termsBody">;
};

const BrandContext = createContext<ClientBrand | null>(null);

export function BrandProvider({ brand, children }: { brand: ClientBrand; children: ReactNode }) {
  return <BrandContext.Provider value={brand}>{children}</BrandContext.Provider>;
}

export function useBrand(): ClientBrand {
  const brand = useContext(BrandContext);
  if (!brand) throw new Error("useBrand must be used inside BrandProvider");
  return brand;
}
