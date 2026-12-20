import type { ReactNode } from "react";
import { PathLabel } from "@/components/path-label";

type PageIntroProps = {
  path: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageIntro({
  path,
  eyebrow,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <header className="max-w-3xl pb-10 pt-12 sm:pb-12 sm:pt-16 lg:pt-20">
      <PathLabel path={path} />
      {eyebrow ? (
        <p className="mb-3 text-eyebrow font-semibold uppercase tracking-[0.16em] text-ink-secondary">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-editorial text-h1 font-bold tracking-tight text-ink">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 max-w-2xl text-lead text-ink-secondary">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  );
}
