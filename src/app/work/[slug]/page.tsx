import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featuredProjects, getProject } from "@/lib/projects";
import Container from "@/components/ui/Container";
import MonoLabel from "@/components/ui/MonoLabel";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hasPhones = project.phones.length > 0;

  return (
    <article className="section min-h-screen pt-20">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="col-full mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#work"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted hover:text-fg"
          >
            ← Work
          </Link>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-fg px-5 py-2.5 text-sm font-semibold text-bg"
          >
            View live ↗
          </a>
        </div>

        <header className="col-full mb-10 max-w-3xl">
          <MonoLabel className="text-faint">
            {project.number} · {project.year} · {project.client}
          </MonoLabel>
          <h1 className="display mt-4 text-[clamp(2.5rem,7vw,5rem)]">
            {project.title}
          </h1>
          <p className="mt-4 text-base text-muted sm:text-lg">
            {project.summary}
          </p>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
            Built at Nova Systems
          </p>
        </header>

        {/* Hero desktop — large, sharp, no crop */}
        <div className="col-full overflow-hidden border border-line bg-surface">
          <Image
            src={project.desktop}
            alt={`${project.title} desktop`}
            width={1800}
            height={1125}
            priority
            className="h-auto w-full object-contain object-top"
            sizes="100vw"
          />
        </div>

        {/* Phones — only when phone files exist */}
        {hasPhones && (
          <div className="col-full mt-12">
            <MonoLabel className="text-faint">Mobile</MonoLabel>
            <div className="mt-6 flex flex-wrap justify-center gap-6 sm:gap-8">
              {project.phones.map((src, i) => (
                <div
                  key={src}
                  className="w-[42%] max-w-[220px] overflow-hidden rounded-[1.4rem] border border-line bg-black shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:w-[30%] sm:max-w-[260px]"
                >
                  <Image
                    src={src}
                    alt={`${project.title} phone ${i + 1}`}
                    width={520}
                    height={1040}
                    className="h-auto w-full object-contain"
                    sizes="260px"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery — full width, one after another. Never fake as phones. */}
        {project.gallery.length > 0 && (
          <div className="col-full mt-16 space-y-8 sm:mt-20 sm:space-y-12">
            <MonoLabel className="text-faint">Gallery</MonoLabel>
            {project.gallery.map((src, i) => (
              <div
                key={src}
                className="overflow-hidden border border-line bg-surface"
              >
                <Image
                  src={src}
                  alt={`${project.title} gallery ${i + 1}`}
                  width={1800}
                  height={1200}
                  className="h-auto w-full object-contain object-top"
                  sizes="100vw"
                />
              </div>
            ))}
          </div>
        )}

        <div className="col-full mt-16 flex flex-wrap items-center gap-4 border-t border-line pt-10">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-fg px-6 py-3.5 text-sm font-semibold text-bg"
          >
            View live ↗
          </a>
          <Link
            href="/#work"
            className="inline-flex border border-fg px-6 py-3.5 text-sm font-medium"
          >
            Back to work
          </Link>
        </div>
      </Container>
    </article>
  );
}
