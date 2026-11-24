import { SITE } from "@/lib/constants";
import MonoLabel from "@/components/ui/MonoLabel";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <MonoLabel className="text-faint">
          © {new Date().getFullYear()} {SITE.name}
        </MonoLabel>
        <div className="flex flex-wrap gap-5 mono text-[11px] uppercase tracking-[0.16em] text-muted">
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-fg"
          >
            GitHub
          </a>
          {SITE.linkedin.startsWith("http") ? (
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-fg"
            >
              LinkedIn
            </a>
          ) : (
            <span className="text-faint">[ADD: LinkedIn]</span>
          )}
          <a href={`mailto:${SITE.email}`} className="hover:text-fg">
            Email
          </a>
          <a href={SITE.resumePath} download className="hover:text-fg">
            Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
