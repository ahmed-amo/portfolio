"use client";

import { skillIcons, skillMarquee, skillsByCapability } from "@/lib/skills";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

/** Hybrid: capability table + floating icon grid + marquees (old energy, B&W). */
export default function Skills() {
  const columns = Object.entries(skillsByCapability);

  return (
    <section id="skills" className="section overflow-hidden">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="col-full mb-10 sm:mb-14">
          <MonoLabel className="text-faint">04 — Skills</MonoLabel>
          <h2 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">
            Capabilities
          </h2>
          <p className="mt-3 max-w-lg text-sm text-muted">
            Stack I ship with — animated like the old site, structured like a
            hiring brief.
          </p>
        </div>

        {/* Floating icon grid */}
        <div className="col-full mb-12 grid grid-cols-6 gap-3 sm:grid-cols-8 sm:gap-4 md:grid-cols-11">
          {skillIcons.map((tech, i) => (
            <div
              key={tech.name}
              title={tech.name}
              className="skill-float group relative flex aspect-square items-center justify-center rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-fg"
              style={{
                animationDelay: `${(i % 7) * 0.18}s`,
                animationDuration: `${2.6 + (i % 5) * 0.35}s`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tech.src}
                alt={tech.name}
                width={40}
                height={40}
                className="skill-icon h-7 w-7 object-contain sm:h-9 sm:w-9"
                loading="lazy"
              />
              <span className="pointer-events-none absolute -bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[10px] text-muted opacity-0 transition group-hover:opacity-100">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Marquee rows */}
        <div className="col-full mb-14 space-y-3">
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee-track flex gap-3">
              {[...skillMarquee, ...skillMarquee].map((item, i) => (
                <span
                  key={`a-${i}`}
                  className="inline-flex shrink-0 items-center border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="marquee-track-reverse flex gap-3">
              {[...skillMarquee].reverse().concat([...skillMarquee].reverse()).map(
                (item, i) => (
                  <span
                    key={`b-${i}`}
                    className="inline-flex shrink-0 items-center border border-line bg-fg px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-bg"
                  >
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Capability table */}
        <div className="col-full overflow-x-auto border-t border-line">
          <table className="w-full min-w-[48rem] border-collapse text-left">
            <thead>
              <tr>
                {columns.map(([group]) => (
                  <th
                    key={group}
                    className="border-b border-line px-3 py-4 font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-faint sm:px-4"
                  >
                    {group}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="align-top">
                {columns.map(([group, items]) => (
                  <td
                    key={group}
                    className="border-r border-line px-3 py-5 last:border-r-0 sm:px-4"
                  >
                    <ul className="space-y-2 text-sm text-muted">
                      {items.map((item) => (
                        <li key={item} className="leading-snug">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
