"use client";

import { skillIcons, skillsByCapability } from "@/lib/skills";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

/** Hireable skills — curated icons + tight capability table. No marquees. */
export default function Skills() {
  const columns = Object.entries(skillsByCapability);

  return (
    <section id="skills" className="section overflow-hidden">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="col-full mb-10 sm:mb-12">
          <MonoLabel className="text-faint">04 — Capabilities</MonoLabel>
          <h2 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">
            What I ship with
          </h2>
          <p className="mt-3 max-w-lg text-sm text-muted">
            A focused stack — production full-stack plus ML/AI where it matters.
          </p>
        </div>

        <div className="col-full mb-12 grid grid-cols-5 gap-3 sm:grid-cols-10 sm:gap-4">
          {skillIcons.map((tech, i) => (
            <div
              key={tech.name}
              title={tech.name}
              className="skill-float group relative flex aspect-square items-center justify-center rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-fg"
              style={{
                animationDelay: `${(i % 5) * 0.15}s`,
                animationDuration: `${2.8 + (i % 4) * 0.3}s`,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tech.src}
                alt={tech.name}
                width={36}
                height={36}
                className="skill-icon h-7 w-7 object-contain sm:h-8 sm:w-8"
                loading="lazy"
              />
              <span className="pointer-events-none absolute -bottom-6 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap text-[10px] text-muted opacity-0 transition group-hover:opacity-100">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        <div className="col-full overflow-x-auto border-t border-line">
          <table className="w-full min-w-[40rem] border-collapse text-left">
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
