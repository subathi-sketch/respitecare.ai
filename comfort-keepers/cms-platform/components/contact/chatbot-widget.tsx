"use client";

import { useEffect } from "react";

/**
 * Accepts either:
 *  - A raw <script> HTML string from WordPress (e.g. the "Chatbot ID" ACF field)
 *  - A plain chatbot ID string (legacy fallback)
 *
 * Parses the script tag attributes and injects a real <script> element
 * so the browser executes it. Also pins the widget to bottom-right via CSS.
 *
 * Injection is deferred until the page is idle (or the visitor interacts), so
 * the third party's script — and everything it boots — never runs inside the
 * page's Total Blocking Time window. The widget is a floating "chat with us"
 * button; nothing above the fold waits for it.
 */

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

/**
 * Runs `run` after the page has loaded and the main thread is idle, or as soon
 * as the visitor interacts with the page. Returns a cancel function.
 */
function whenIdle(run: () => void): () => void {
  const w = window as IdleWindow;
  const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

  let scheduled = false;
  let idleId: number | null = null;
  let idleTimer: ReturnType<typeof setTimeout> | null = null;
  let loadTimeout: ReturnType<typeof setTimeout> | null = null;

  const detach = () => {
    window.removeEventListener("load", onLoad);
    for (const event of events) {
      window.removeEventListener(event, onInteract, true);
    }
  };

  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    detach();
    if (loadTimeout) clearTimeout(loadTimeout);

    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(run, { timeout: 2000 });
    } else {
      idleTimer = setTimeout(run, 300);
    }
  };

  const onLoad = () => schedule();
  const onInteract = () => schedule();

  window.addEventListener("load", onLoad, { once: true });
  for (const event of events) {
    window.addEventListener(event, onInteract, { passive: true, capture: true, once: true });
  }

  if (document.readyState === "complete") {
    // Loaded before this component hydrated — still wait for an idle slice.
    schedule();
  } else {
    // Safety net: `load` can be held up by a slow subresource.
    loadTimeout = setTimeout(schedule, 4000);
  }

  return () => {
    scheduled = true; // a pending idle callback must not run after unmount
    detach();
    if (idleTimer) clearTimeout(idleTimer);
    if (loadTimeout) clearTimeout(loadTimeout);
    if (idleId !== null && typeof w.cancelIdleCallback === "function") {
      w.cancelIdleCallback(idleId);
    }
  };
}

export function ChatbotWidget({ chatbotId }: { chatbotId: string }) {
  useEffect(() => {
    if (!chatbotId?.trim()) return;

    let cancelled = false;
    let stopWaiting: (() => void) | null = null;

    const inject = () => {
      if (cancelled) return;

      // ── 1. Parse attributes from the raw script HTML ──────────────────────
      let src = "";
      const dataAttrs: Record<string, string> = {};
      let isDeferred = false;

      const isScriptTag = chatbotId.trim().startsWith("<script");

      if (isScriptTag) {
        // Extract src="..."
        const srcMatch = chatbotId.match(/src=["']([^"']+)["']/i);
        if (srcMatch) src = srcMatch[1];

        // Extract all data-* attributes
        const dataRe = /(data-[\w-]+)=["']([^"']*)["']/gi;
        let m: RegExpExecArray | null;
        while ((m = dataRe.exec(chatbotId)) !== null) {
          dataAttrs[m[1]] = m[2];
        }

        // Check for defer keyword
        isDeferred = /\bdefer\b/i.test(chatbotId);
      }

      // ── 2. Inject bottom-right positioning CSS ───────────────────────────
      const styleId = "__chatbot_style";
      if (!document.getElementById(styleId)) {
        const style = document.createElement("style");
        style.id = styleId;
        style.textContent = `
          /* Pin chat widget to bottom-right */
          [data-widget-id],
          #LeadConnector__ChatWidget,
          .leadconnector-chat-widget,
          iframe[src*="apigateway.co"],
          iframe[src*="leadconnectorhq.com"] {
            position: fixed !important;
            bottom: 24px !important;
            right: 24px !important;
            left: auto !important;
            z-index: 9999 !important;
          }
        `;
        document.head.appendChild(style);
      }

      // ── 3. Inject the script element ─────────────────────────────────────
      const scriptId = "__chatbot_script";
      if (!document.getElementById(scriptId) && src) {
        const script = document.createElement("script");
        script.id = scriptId;
        script.src = src;
        if (isDeferred) script.defer = true;
        else script.async = true;

        // Forward all data-* attributes
        Object.entries(dataAttrs).forEach(([key, val]) =>
          script.setAttribute(key, val)
        );

        document.body.appendChild(script);
      }
    };

    stopWaiting = whenIdle(inject);

    return () => {
      cancelled = true;
      stopWaiting?.();
      document.getElementById("__chatbot_script")?.remove();
      document.getElementById("__chatbot_style")?.remove();
    };
  }, [chatbotId]);

  return null;
}
