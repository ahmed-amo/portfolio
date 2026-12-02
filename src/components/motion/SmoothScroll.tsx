"use client";

import { useEffect } from "react";
import type Lenis from "lenis";
import {
  isMobileViewport,
  isTouchDevice,
  prefersReducedMotion,
} from "@/lib/motion";

/**
 * Lenis smooth scroll synced with GSAP ScrollTrigger.
 * Disabled on mobile / touch / reduced-motion — native scroll only.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice() || isMobileViewport()) {
      return;
    }

    let destroyed = false;
    let lenis: Lenis | null = null;
    let tickerCb: ((time: number) => void) | null = null;
    let gsap: typeof import("gsap").default | null = null;

    (async () => {
      const [lenisMod, gsapMod, stMod] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (destroyed) return;

      gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);

      const LenisCtor = lenisMod.default;
      lenis = new LenisCtor({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        touchMultiplier: 1,
      });

      document.documentElement.classList.add("lenis", "lenis-smooth");
      lenis.on("scroll", () => {
        ScrollTrigger.update();
      });

      tickerCb = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCb);
      gsap.ticker.lagSmoothing(0);
    })();

    return () => {
      destroyed = true;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
      if (gsap && tickerCb) gsap.ticker.remove(tickerCb);
      lenis?.destroy();
    };
  }, []);

  return <>{children}</>;
}
