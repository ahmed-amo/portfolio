import { SITE } from "@/lib/constants";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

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
            <p className="text-fg">{SITE.summary}</p>
            <p>
              Through{" "}
              <span className="text-fg">Nova Systems</span> I&apos;ve shipped
              20+ client products end-to-end. On the AI side, I build systems
              like RadAgent — CNN vision, agent orchestration, and safety under
              uncertainty — without overselling academic work as production.
            </p>
            <p>
              Looking for{" "}
              <span className="text-fg">Full Stack</span> and{" "}
              <span className="text-fg">ML/AI Engineer</span> roles where I own
              delivery from API to GCP — and can grow applied AI in real
              products.
            </p>
            <p>
              Based in {SITE.location}. Master&apos;s in AI &amp; Data Science
              (Constantine 2, 2026). Bachelor&apos;s in Software Engineering
              (2023).
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
