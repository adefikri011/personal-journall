import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PathLabel } from "@/components/path-label";

type SectionHeadingProps = {
  path: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
};

export function SectionHeading({
  path,
  title,
  description,
  href,
  linkLabel = "Lihat semua",
  children,
}: SectionHeadingProps) {
  return (
    <div className="mb-7 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <PathLabel path={path} />
        <h2 className="font-editorial text-h2 font-bold tracking-tight text-ink">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 max-w-2xl text-body text-ink-secondary">
            {description}
          </p>
        ) : null}
      </div>
      {children}
      {href && linkLabel ? (
        <Link
          className="inline-flex min-h-11 w-fit shrink-0 items-center gap-2 text-ui font-semibold text-ink underline underline-offset-4 decoration-brand-accent decoration-2"
          href={href}
        >
          {linkLabel}
          <ArrowUpRight aria-hidden="true" className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}
