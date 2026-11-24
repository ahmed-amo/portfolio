import { aaylaLiveStats } from "@/lib/projects";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";
import Link from "next/link";

/** Why: terminal proof block — real scale numbers beat adjectives. */
export default function LiveSystem() {
  return (
    <section id="live" className="section section--invert">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="col-full mb-8 flex flex-col gap-2 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <MonoLabel>02 — Live system</MonoLabel>
            <h2 className="display mt-3 text-[clamp(2.25rem,5vw,3.75rem)]">
              Aayla in production
            </h2>
          </div>
          <Link
            href="/work/aayla"
            className="mono text-[11px] uppercase tracking-[0.16em] underline-offset-4 hover:underline"
          >
            Full case study →
          </Link>
        </div>

        <div className="col-full border border-current">
          <div className="flex items-center justify-between border-b border-current px-4 py-2 sm:px-5">
            <MonoLabel>aayla@gcp:~</MonoLabel>
            <MonoLabel className="opacity-50">status: live</MonoLabel>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
            <code>
              {`$ cat /ops/aayla/status.json
{
${aaylaLiveStats
  .map((row) => `  "${row.key}": "${row.value}",  // ${row.label}`)
  .join("\n")}
}

$ # Only verified numbers. Unknowns stay as [ADD: …].`}
            </code>
          </pre>
        </div>
      </Container>
    </section>
  );
}
