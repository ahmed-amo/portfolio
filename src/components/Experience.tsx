import { education, experience, languages } from "@/lib/experience";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

/** Why: impact timeline from 2024 — no vanity years or fake %. */
export default function Experience() {
  return (
    <section id="experience" className="section section--invert">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="col-full mb-10 sm:mb-14">
          <MonoLabel>04 — Experience</MonoLabel>
          <h2 className="display mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">
            Experience
          </h2>
          <p className="mt-3 mono text-[11px] uppercase tracking-[0.14em] opacity-50">
            Professional work from 2024
          </p>
        </div>

        <ol className="col-full">
          {experience.map((job, index) => (
            <li
              key={job.company}
              className="grid grid-cols-12 gap-x-4 border-t border-current/20 py-8 sm:py-10"
            >
              <div className="col-span-12 mb-3 sm:col-span-3 sm:mb-0">
                <MonoLabel className="opacity-50">{job.period}</MonoLabel>
                <p className="mt-2 mono text-[10px] opacity-40">
                  {String(index + 1).padStart(2, "0")}
                </p>
              </div>
              <div className="col-span-12 sm:col-span-9">
                <h3 className="display text-3xl sm:text-4xl">{job.company}</h3>
                <p className="mt-1 text-sm opacity-60">{job.role}</p>
                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed opacity-70">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="opacity-40">—</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="col-full mt-12 grid grid-cols-12 gap-8 border-t border-current/20 pt-10">
          <div className="col-span-12 md:col-span-7">
            <MonoLabel className="opacity-50">Education</MonoLabel>
            <ul className="mt-4 space-y-4">
              {education.map((ed) => (
                <li key={ed.title}>
                  <p className="mono text-[10px] uppercase tracking-[0.14em] opacity-40">
                    {ed.period}
                  </p>
                  <p className="mt-1 text-base">{ed.title}</p>
                  <p className="text-sm opacity-55">{ed.org}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-5">
            <MonoLabel className="opacity-50">Languages</MonoLabel>
            <ul className="mt-4 space-y-2">
              {languages.map((lang) => (
                <li
                  key={lang.name}
                  className="flex justify-between border-b border-current/15 py-2 text-sm"
                >
                  <span>{lang.name}</span>
                  <span className="mono text-[11px] uppercase tracking-[0.14em] opacity-50">
                    {lang.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
