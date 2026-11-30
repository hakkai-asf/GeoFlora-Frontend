"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function LandingScroll() {
  useEffect(() => {
    const scroll = new Lenis({ autoRaf: true, lerp: .095, smoothWheel: true, syncTouch: false });

    function followSection(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href^='#']") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      const hash = link.hash;
      const target = hash ? document.getElementById(hash.slice(1)) : null;
      if (!target) return;

      event.preventDefault();
      if (location.hash !== hash) history.pushState(history.state, "", hash);
      scroll.resize();
      scroll.scrollTo(target, {
        immediate: link.classList.contains("skip-link"),
        duration: .9,
        easing: (time) => 1 - (1 - time) ** 4,
        onComplete: () => {
          if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
          target.focus({ preventScroll: true });
        },
      });
    }

    document.addEventListener("click", followSection);
    return () => {
      document.removeEventListener("click", followSection);
      scroll.destroy();
    };
  }, []);

  return null;
}
