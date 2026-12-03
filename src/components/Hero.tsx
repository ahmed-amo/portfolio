"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { SITE } from "@/lib/constants";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";
import HeroWebGL from "@/components/motion/HeroWebGL";
import {
  prefersReducedMotion,
  scrambleText,
  splitChars,
} from "@/lib/motion";

/** Hero: compact name, strong CTAs, portrait on the right. */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const firstRef = useRef<HTMLSpanElement>(null);
  const lastRef = useRef<HTMLSpanElement>(null);
  const scrambleRef = useRef<HTMLParagraphElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const firstEl = firstRef.current;
    const lastEl = lastRef.current;
    const scrambleEl = scrambleRef.current;
    if (!firstEl || !lastEl) return;

    if (prefersReducedMotion()) {
      if (scrambleEl) {
        scrambleEl.textContent = `${SITE.role} / ${SITE.tagline}`;
      }
      return;
    }

    let cancelled = false;
    let killScramble: (() => void) | undefined;
    let chars: HTMLSpanElement[] = [];
    let ctxCleanup: (() => void) | undefined;

    (async () => {
      const [gsapMod, stMod] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      const gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);

      chars = [...splitChars(firstEl), ...splitChars(lastEl)];
      gsap.set(chars, { yPercent: 110, opacity: 0 });

      const startHero = () => {
        if (cancelled) return;

        gsap.to(chars, {
          yPercent: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.028,
          ease: "power3.out",
          delay: 0.05,
        });

        if (portraitRef.current) {
          gsap.fromTo(
            portraitRef.current,
            { opacity: 0, y: 40, scale: 1.04 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.1,
              ease: "power3.out",
              delay: 0.15,
            }
          );
        }

        if (scrambleEl) {
          killScramble = scrambleText(
            scrambleEl,
            `${SITE.role} / ${SITE.tagline}`,
            1.3
          );
        }

        const onMove = (e: MouseEvent) => {
          chars.forEach((ch) => {
            const r = ch.getBoundingClientRect();
            const cx = r.left + r.width / 2;
            const cy = r.top + r.height / 2;
            const d = Math.hypot(e.clientX - cx, e.clientY - cy);
            const influence = Math.max(0, 1 - d / 140);
            const skew = (e.clientX - cx) * influence * 0.06;
            ch.style.transform = `translate3d(0, ${-influence * 8}px, 0) skewX(${skew}deg)`;
          });
        };
        const onLeave = () => {
          chars.forEach((ch) => {
            ch.style.transform = "";
          });
        };
        firstEl.parentElement?.addEventListener("mousemove", onMove);
        firstEl.parentElement?.addEventListener("mouseleave", onLeave);

        if (ringRef.current && scrollRef.current) {
          const circ = 2 * Math.PI * 18;
          ringRef.current.style.strokeDasharray = `${circ}`;
          ringRef.current.style.strokeDashoffset = `${circ}`;

          ScrollTrigger.create({
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => {
              if (!ringRef.current || !scrollRef.current) return;
              const p = self.progress;
              ringRef.current.style.strokeDashoffset = `${circ * (1 - p)}`;
              const label = scrollRef.current.querySelector(".scroll-label");
              if (label) {
                (label as HTMLElement).style.opacity = p > 0.08 ? "0" : "1";
              }
            },
          });
        }

        ctxCleanup = () => {
          firstEl.parentElement?.removeEventListener("mousemove", onMove);
          firstEl.parentElement?.removeEventListener("mouseleave", onLeave);
        };
      };

      if (document.documentElement.classList.contains("preloader-done")) {
        startHero();
      } else {
        const obs = new MutationObserver(() => {
          if (document.documentElement.classList.contains("preloader-done")) {
            obs.disconnect();
            startHero();
          }
        });
        obs.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["class"],
        });
        window.setTimeout(() => {
          obs.disconnect();
          if (!cancelled) startHero();
        }, 2800);
      }
    })();

    return () => {
      cancelled = true;
      killScramble?.();
      ctxCleanup?.();
    };
  }, []);

  const [firstName, ...rest] = SITE.name.split(" ");
  const lastName = rest.join(" ");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="section relative min-h-[100svh] overflow-hidden pt-24"
    >
      <HeroWebGL />

      <Container className="relative z-10 min-h-[calc(100svh-4rem)] items-center py-12 sm:py-16 lg:py-20">
        {/* Left copy */}
        <div className="col-span-12 flex flex-col justify-center gap-6 lg:col-span-6 lg:gap-7 xl:col-span-6">
          <div className="inline-flex w-fit items-center gap-2 border border-line px-3 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fg opacity-50" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-fg" />
            </span>
            <MonoLabel className="text-muted">
              Open to AI &amp; Full-Stack roles
            </MonoLabel>
          </div>

          {/* Controlled two-line name — one word per line */}
          <h1 className="display text-[clamp(2.75rem,7.5vw,5.25rem)] text-fg">
            <span className="block overflow-hidden">
              <span ref={firstRef} className="inline-block whitespace-nowrap">
                {firstName}
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={lastRef} className="inline-block whitespace-nowrap">
                {lastName}
              </span>
            </span>
          </h1>

          <p
            ref={scrambleRef}
            className="mono min-h-[1.25rem] text-[11px] uppercase tracking-[0.16em] text-muted sm:text-xs"
            aria-label={`${SITE.role} / ${SITE.tagline}`}
          />

          <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {SITE.proofLine}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
            <a
              href="#experience"
              className="group relative inline-flex items-center gap-2 overflow-hidden bg-fg px-6 py-3.5 text-sm font-semibold tracking-wide text-bg transition duration-300 hover:scale-[1.03] sm:px-7 sm:py-4 sm:text-base"
            >
              <span className="relative z-10">View experience</span>
              <svg
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
              <span className="absolute inset-0 origin-left scale-x-0 bg-white/20 transition-transform duration-300 group-hover:scale-x-100" />
            </a>

            <a
              href={SITE.resumePath}
              download
              className="group inline-flex items-center gap-2 border border-fg bg-transparent px-6 py-3.5 text-sm font-semibold tracking-wide text-fg transition duration-300 hover:bg-fg hover:text-bg sm:px-7 sm:py-4 sm:text-base"
            >
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              <span>Download resume</span>
            </a>
          </div>
        </div>

        {/* Right portrait */}
        <div className="col-span-12 mt-10 flex items-center justify-center lg:col-span-6 lg:mt-0 lg:justify-end">
          <div
            ref={portraitRef}
            className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]"
          >
            <div className="absolute -inset-3 border border-line sm:-inset-4" />
            <div className="absolute -top-3 -left-3 h-8 w-8 border-t border-l border-fg sm:-top-4 sm:-left-4" />
            <div className="absolute -right-3 -bottom-3 h-8 w-8 border-r border-b border-fg sm:-right-4 sm:-bottom-4" />

            <div className="relative aspect-[3/4] overflow-hidden border border-line bg-surface">
              <Image
                src="/profile.png"
                alt={SITE.name}
                fill
                priority
                sizes="(max-width: 1024px) 380px, 420px"
                className="object-cover object-top grayscale contrast-[1.1]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/50 via-transparent to-transparent" />
            </div>

            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-faint">
              <span>Portrait</span>
              <span>PNG · /profile.png</span>
            </div>
          </div>
        </div>
      </Container>

      <div
        ref={scrollRef}
        className="pointer-events-none absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="scroll-label mono text-[10px] uppercase tracking-[0.2em] text-muted transition-opacity">
          Scroll
        </span>
        <svg width="40" height="40" viewBox="0 0 44 44" className="-rotate-90">
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            className="text-line"
          />
          <circle
            ref={ringRef}
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="text-fg"
            strokeLinecap="square"
          />
        </svg>
      </div>
    </section>
  );
}
