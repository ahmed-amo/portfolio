"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { SITE } from "@/lib/constants";

const SESSION_KEY = "portfolio-preloader-done";

function subscribe() {
  return () => {};
}

function shouldSkipPreloader(): boolean {
  if (typeof window === "undefined") return false;
  if (new URLSearchParams(window.location.search).has("preload")) return false;
  if (prefersReducedMotion()) return true;
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

/**
 * First-load preloader: 000→100, name slam, clip-path wipe.
 * Add ?preload=1 to force replay. Max interaction block ~2.5s.
 */
export default function Preloader() {
  const skip = useSyncExternalStore(subscribe, shouldSkipPreloader, () => false);
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const finished = useRef(false);

  useEffect(() => {
    if (skip) {
      document.documentElement.classList.add("preloader-done");
      return;
    }

    let killed = false;
    const hardCap = window.setTimeout(() => {
      void finish();
    }, 2500);

    async function finish() {
      if (killed || finished.current) return;
      finished.current = true;
      killed = true;
      window.clearTimeout(hardCap);
      sessionStorage.setItem(SESSION_KEY, "1");
      document.documentElement.classList.add("preloader-done");
      document.body.style.overflow = "";
      if (rootRef.current) {
        rootRef.current.style.display = "none";
      }
    }

    (async () => {
      const gsapMod = await import("gsap");
      if (killed) return;
      const gsap = gsapMod.default;
      const root = rootRef.current;
      const counter = counterRef.current;
      const name = nameRef.current;
      if (!root || !counter || !name) {
        await finish();
        return;
      }

      document.body.style.overflow = "hidden";

      const obj = { n: 0 };
      gsap
        .timeline({
          onComplete: () => {
            void finish();
          },
        })
        .to(obj, {
          n: 100,
          duration: 1.1,
          ease: "power2.inOut",
          onUpdate: () => {
            counter.textContent = String(Math.floor(obj.n)).padStart(3, "0");
          },
        })
        .to(
          counter,
          { opacity: 0, y: -24, duration: 0.25, ease: "power2.in" },
          "-=0.1"
        )
        .set(name, { opacity: 1 })
        .fromTo(
          name.querySelectorAll(".pre-char"),
          { yPercent: 120, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.028,
            ease: "back.out(1.8)",
          }
        )
        .to(name, { opacity: 0, duration: 0.2, delay: 0.12 })
        .to(root, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.65,
          ease: "power4.inOut",
        });
    })();

    return () => {
      killed = true;
      window.clearTimeout(hardCap);
      document.body.style.overflow = "";
    };
  }, [skip]);

  if (skip) return null;

  const letters = SITE.name.toUpperCase().split("");

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-black text-white"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-hidden
    >
      <span
        ref={counterRef}
        className="font-mono text-[clamp(4rem,18vw,12rem)] font-medium tracking-tighter tabular-nums"
      >
        000
      </span>
      <div
        ref={nameRef}
        className="absolute flex overflow-hidden opacity-0 font-mono text-[clamp(1.25rem,4vw,2.5rem)] tracking-[0.2em]"
      >
        {letters.map((ch, i) => (
          <span key={`${ch}-${i}`} className="pre-char inline-block">
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </div>
    </div>
  );
}
