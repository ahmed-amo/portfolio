import { SITE } from "@/lib/constants";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

/** Why: short human About — what you want, not a biography dump. */
export default function About() {
  return (
    <section id="about" className="section">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="col-full grid grid-cols-12 gap-8 lg:gap-12">
          <div className="col-span-12 lg:col-span-4">
            <MonoLabel className="text-faint">05 — About</MonoLabel>
            <h2 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">
              About
            </h2>
          </div>

          <div className="col-span-12 space-y-6 text-base leading-relaxed text-muted sm:text-lg lg:col-span-7 lg:col-start-6">
            <p>
              I&apos;m {SITE.name.split(" ")[0]} — a full-stack engineer moving
              into AI engineering. I design, ship, and operate production
              systems: multi-tenant SaaS, mobile clients, APIs, and cloud
              deployments.
            </p>
            <p>
              I&apos;m looking for{" "}
              <span className="text-fg">AI Engineer</span> and{" "}
              <span className="text-fg">Full-Stack Engineer</span> roles where I
              own product end-to-end — from data and models to the systems that
              serve real users on GCP.
            </p>
            <p>
              Based in {SITE.location}. Master&apos;s in AI &amp; Data Science
              (University of Constantine 2, 2026). Bachelor&apos;s in Software
              Engineering (2023).
            </p>
            <p className="mono text-xs uppercase tracking-[0.14em] text-faint">
              [ADD: 1–2 personal lines — how you work, what you want next]
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
