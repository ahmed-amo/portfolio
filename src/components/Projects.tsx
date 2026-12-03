import Image from "next/image";
import Link from "next/link";
import { featuredProjects } from "@/lib/projects";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

export { featuredProjects } from "@/lib/projects";
export type { PortfolioProject as FeaturedProject } from "@/lib/projects";

/**
 * Homepage work rows — desktop.webp full width, logo + soft glow,
 * optional phone overlap, year / title / summary / View live.
 */
export default function Projects() {
  return (
    <section id="work" className="section">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="col-full mb-10 sm:mb-14">
          <MonoLabel className="text-faint">02 — Work</MonoLabel>
          <h2 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">
            Selected work
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Client products shipped through Nova Systems — live links only.
          </p>
        </div>

        <ul className="col-full space-y-16 sm:space-y-24">
          {featuredProjects.map((project) => {
            const phonePreview = project.phones[0];
            return (
              <li key={project.slug} className="border-t border-line pt-10">
                <div className="grid grid-cols-12 gap-6 lg:gap-10">
                  {/* Visual stage */}
                  <div className="relative col-span-12 lg:col-span-8">
                    <Link
                      href={`/work/${project.slug}`}
                      className="group relative block"
                    >
                      <div className="relative w-full overflow-hidden border border-line bg-surface">
                        <Image
                          src={project.desktop}
                          alt={`${project.title} desktop`}
                          width={1600}
                          height={1000}
                          className="h-auto w-full object-contain object-top transition duration-500 group-hover:opacity-95"
                          sizes="(max-width: 1024px) 100vw, 66vw"
                          priority={project.slug === "jawda-delivery"}
                        />

                        {/* Logo on bottom line + soft brand glow (no color plate) */}
                        <div className="absolute bottom-0 left-0 right-0 flex items-end px-4 pb-4 sm:px-6 sm:pb-5">
                          <div className="relative">
                            <div
                              className="pointer-events-none absolute -inset-6 rounded-full bg-white/25 blur-2xl"
                              aria-hidden
                            />
                            <Image
                              src={project.logo}
                              alt=""
                              width={72}
                              height={72}
                              className="relative h-10 w-10 object-contain sm:h-12 sm:w-12"
                            />
                          </div>
                        </div>
                      </div>

                      {phonePreview && (
                        <div className="pointer-events-none absolute -right-2 bottom-[-6%] w-[28%] max-w-[140px] sm:-right-3 sm:max-w-[160px] lg:-right-6 lg:max-w-[180px]">
                          <div className="overflow-hidden rounded-[1.1rem] border border-line bg-black shadow-[0_20px_50px_rgba(0,0,0,0.55)]">
                            <Image
                              src={phonePreview}
                              alt=""
                              width={360}
                              height={720}
                              className="h-auto w-full object-contain"
                              sizes="180px"
                            />
                          </div>
                        </div>
                      )}
                    </Link>
                  </div>

                  {/* Copy */}
                  <div className="col-span-12 flex flex-col justify-center lg:col-span-4 lg:pl-2">
                    <MonoLabel className="text-faint">{project.year}</MonoLabel>
                    <h3 className="display mt-3 text-[clamp(1.75rem,4vw,2.75rem)]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="hover:opacity-80"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                      Client · {project.client}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {project.summary}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-fg px-5 py-3 text-sm font-semibold text-bg transition hover:opacity-90"
                      >
                        View live
                        <span aria-hidden>↗</span>
                      </a>
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex border border-fg px-5 py-3 text-sm font-medium transition hover:bg-fg hover:text-bg"
                      >
                        Case study
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
