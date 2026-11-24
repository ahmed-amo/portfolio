import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects } from "@/lib/projects";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.id }));
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.id === slug);
  if (!project) notFound();

  return (
    <article className="section min-h-screen pt-14">
      <Container className="py-16 sm:py-20">
        <div className="col-full mb-10">
          <Link
            href="/#work"
            className="mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-fg"
          >
            ← Work
          </Link>
        </div>

        <header className="col-full grid grid-cols-12 gap-8 border-b border-line pb-10">
          <div className="col-span-12 lg:col-span-8">
            <MonoLabel className="text-faint">
              {project.number} · {project.status} · Stub (Phase 4)
            </MonoLabel>
            <h1 className="display mt-4 text-[clamp(2.75rem,8vw,6rem)]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">
              {project.tagline}
            </p>
          </div>

          <aside className="col-span-12 space-y-4 border border-line p-5 lg:col-span-4">
            <MonoLabel className="text-faint">Metadata</MonoLabel>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-line pb-2">
                <dt className="text-faint">Status</dt>
                <dd>{project.status}</dd>
              </div>
              <div className="border-b border-line pb-2">
                <dt className="mb-2 text-faint">Stack</dt>
                <dd className="mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {project.stack.join(" · ")}
                </dd>
              </div>
              {project.links?.map((link) => (
                <div key={link.url} className="flex justify-between gap-4">
                  <dt className="text-faint">{link.label}</dt>
                  <dd>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      Open ↗
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </header>

        {project.image && (
          <div className="col-full relative mt-10 aspect-[16/9] overflow-hidden border border-line grayscale">
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 1400px) 100vw, 1400px"
              className="object-cover object-top"
              priority
            />
          </div>
        )}

        <div className="col-full mt-12 max-w-2xl space-y-4 text-sm leading-relaxed text-muted">
          <p>
            Full case study (Problem, Approach, Architecture, Result) lands in
            Phase 4. No invented metrics or architecture details on this stub.
          </p>
          {project.id === "aayla" && (
            <ul className="mono space-y-2 text-xs text-faint">
              <li>[ADD: exact GCP services used]</li>
              <li>
                [ADD: regions, scaling, monitoring, backup, CI/CD, monthly cost]
              </li>
              <li>[ADD: what I personally built]</li>
            </ul>
          )}
          {project.id === "ai-slot" && (
            <ul className="mono space-y-2 text-xs text-faint">
              <li>[ADD: project title]</li>
              <li>[ADD: honest label — Production / Academic / Personal]</li>
              <li>[ADD: repo or demo link]</li>
            </ul>
          )}
        </div>
      </Container>
    </article>
  );
}
