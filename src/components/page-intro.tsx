import type { ReactNode } from "react";

type PageIntroProps = {
  className?: string;
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  children?: ReactNode;
};

export function PageIntro({
  className,
  eyebrow,
  title,
  description,
  children,
}: PageIntroProps) {
  return (
    <header className={`page-heading ${className ?? ""}`.trim()}>
      {eyebrow ? (
        <p className="page-heading__eyebrow">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="font-editorial text-h1 font-semibold tracking-tight text-ink">{title}</h1>
      {description ? (
        <p className="mt-4 max-w-2xl font-editorial text-lead text-ink-secondary">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  );
}
