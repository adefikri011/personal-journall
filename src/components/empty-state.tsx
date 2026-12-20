import Link from "next/link";

type EmptyStateProps = {
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
};

export function EmptyState({
  title,
  description,
  href,
  linkLabel,
}: EmptyStateProps) {
  return (
    <div className="border-t border-line py-8">
      <h2 className="font-editorial text-h3 font-semibold tracking-tight text-ink">
        {title}
      </h2>
      <p className="mt-2 max-w-xl text-ui leading-relaxed text-ink-secondary">
        {description}
      </p>
      {href && linkLabel ? (
        <Link className="action-text mt-2" href={href}>
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
