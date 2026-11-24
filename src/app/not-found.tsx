import Link from "next/link";
import MonoLabel from "@/components/ui/MonoLabel";

export default function NotFound() {
  return (
    <div className="section flex min-h-[70vh] items-center pt-14">
      <div className="mx-auto max-w-[1400px] px-4 py-24 sm:px-6 lg:px-8">
        <MonoLabel className="text-faint">404</MonoLabel>
        <h1 className="display mt-3 text-[clamp(3rem,10vw,6rem)]">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-muted">
          That route doesn&apos;t exist.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex bg-fg px-5 py-3 text-sm font-medium text-bg"
        >
          Home
        </Link>
      </div>
    </div>
  );
}
