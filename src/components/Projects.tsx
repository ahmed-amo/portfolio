"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { featuredProjects } from "@/lib/projects";
import MonoLabel from "@/components/ui/MonoLabel";
import {
  isMobileViewport,
  prefersReducedMotion,
} from "@/lib/motion";

function subscribeViewport(onChange: () => void) {
  const mq = window.matchMedia("(max-width: 768px)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export { featuredProjects } from "@/lib/projects";
export type { FeaturedProject } from "@/lib/projects";

function ProjectCard({
  project,
  index,
  compact,
}: {
  project: (typeof featuredProjects)[number];
  index: number;
  compact?: boolean;
}) {
  return (
    <article
      className={
        compact
          ? "relative flex min-h-[70vh] w-full flex-col justify-end border-b border-line px-5 pb-12 pt-10"
          : "relative flex h-full w-[min(100vw,900px)] shrink-0 flex-col justify-end border-r border-line px-6 pb-16 sm:px-10 lg:w-[85vw] lg:max-w-[1000px] lg:px-14"
      }
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt=""
            fill
            sizes={compact ? "100vw" : "1000px"}
            className="object-cover object-top opacity-[0.2] grayscale"
            priority={index === 0}
          />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,#2a2a2a_0%,transparent_55%)]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/85 to-bg/40" />
      </div>

      <p className="display text-[clamp(4rem,16vw,11rem)] leading-none text-fg/12">
        {project.number}
      </p>

      <div className="mt-1 flex flex-wrap items-baseline gap-3">
        <h3 className="display text-[clamp(2rem,7vw,5rem)]">{project.title}</h3>
        <MonoLabel className="text-faint">{project.status}</MonoLabel>
      </div>

      <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
        {project.tagline}
      </p>

      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
        {project.stack.join(" · ")}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={project.href}
          className="inline-flex bg-fg px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
        >
          Open case study
        </Link>
        {project.links?.map((link) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex border border-fg px-5 py-3 text-sm font-medium transition hover:bg-fg hover:text-bg"
          >
            {link.label} ↗
          </a>
        ))}
      </div>
    </article>
  );
}

/**
 * Desktop: pinned horizontal scroll.
 * Mobile: normal vertical stack — no pin, no Lenis fight.
 */
export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const mobile = useSyncExternalStore(
    subscribeViewport,
    isMobileViewport,
    () => true
  );

  useEffect(() => {
    if (mobile || prefersReducedMotion()) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    let ctx: { revert: () => void } | undefined;
    let cancelled = false;

    (async () => {
      const [gsapMod, stMod] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;

      const gsap = gsapMod.default;
      const { ScrollTrigger } = stMod;
      gsap.registerPlugin(ScrollTrigger);

      const getScroll = () =>
        Math.max(0, track.scrollWidth - window.innerWidth);

      ctx = gsap.context(() => {
        gsap.to(track, {
          x: () => -getScroll(),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${getScroll() + window.innerHeight * 0.4}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      }, section);

      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [mobile]);

  if (mobile) {
    return (
      <section id="work" className="section relative">
        <div className="px-5 pt-16 pb-6 sm:px-8">
          <MonoLabel className="text-faint">01 — Work</MonoLabel>
          <h2 className="display mt-2 text-[clamp(2rem,8vw,3rem)]">
            Featured work
          </h2>
          <p className="mt-2 max-w-sm text-sm text-muted">
            Production systems — scroll normally.
          </p>
        </div>
        <div>
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              compact
            />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="work"
      className="section relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-8 left-4 z-20 px-2 sm:left-8 lg:left-10">
        <MonoLabel className="text-faint">01 — Work</MonoLabel>
        <h2 className="display mt-2 text-[clamp(2rem,5vw,3.5rem)]">
          Featured work
        </h2>
        <p className="mt-2 max-w-xs text-sm text-muted">
          Keep scrolling — gallery moves horizontally.
        </p>
      </div>

      <div
        ref={trackRef}
        className="flex h-[100svh] w-max items-stretch pt-28 will-change-transform sm:pt-32"
      >
        {featuredProjects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}

        <div className="flex h-full w-[35vw] shrink-0 items-center justify-center px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            Keep scrolling ↓
          </p>
        </div>
      </div>
    </section>
  );
}
