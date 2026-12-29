"use client";

import { useEffect, useRef } from "react";

/**
 * Renders an HTML/script blob from a third-party form builder (GoHighLevel,
 * HubSpot, JotForm, Vendasta, etc.).
 *
 * The embed is injected on the client after mount and deliberately NOT
 * server-rendered. That looks like a downgrade; it is what makes these widgets
 * survive a refresh.
 *
 * When the loader tag ships in the server HTML it executes during parsing,
 * before React hydrates. The widget builds its own element (Vendasta's renders
 * into a shadow root) and starts fetching. React then hydrates this div, resets
 * its contents to match `__html` — which is only the loader tag — and deletes
 * the widget's element. Re-running the script does not recover it: these
 * loaders guard against double-init, so the second execution is a no-op.
 *
 * Whether the form survived therefore came down to whether the script beat
 * hydration. On a cold load it lost the race and the form appeared; on a
 * refresh, with the script cached, it won and the form was gone. Hence "works
 * the first time, disappears on reload", on /contact and /f/<slug> alike.
 *
 * Injecting after mount makes the script's first and only execution happen once
 * React has finished, and React never owns this div's contents, so nothing
 * reconciles them away.
 *
 * Scripts inserted via innerHTML do not execute, so each is re-created with
 * document.createElement to run it.
 *
 * Nothing depends on the embed being in the server response: preflight looks
 * for the `data-contact-form-missing` marker, not for the embed, and these
 * widgets build their fields client-side regardless — the server HTML only ever
 * carried the loader tag, never the form.
 */
export function FormEmbed({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const injectedRef = useRef<string | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || injectedRef.current === html) return;

    injectedRef.current = html;
    container.innerHTML = html;

    const inlineScripts = Array.from(container.querySelectorAll("script"));
    for (const original of inlineScripts) {
      const replacement = document.createElement("script");
      for (const attr of Array.from(original.attributes)) {
        replacement.setAttribute(attr.name, attr.value);
      }
      if (original.textContent) replacement.textContent = original.textContent;
      original.parentNode?.replaceChild(replacement, original);
    }
  }, [html]);

  return (
    <div ref={containerRef} data-contact-form-embed suppressHydrationWarning />
  );
}
