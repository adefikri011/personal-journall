import type { CSSProperties, ReactNode } from "react";
import { Window } from "@/components/desk/window";

type SkeletonShapeProps = {
  className?: string;
  style?: CSSProperties;
};

export function SkeletonRegion({
  children,
  className = "",
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "span";
}) {
  const Region = as;

  return (
    <Region
      aria-busy="true"
      className={`desk-skeleton-region ${className}`.trim()}
      role="status"
    >
      <span className="sr-only">Memuat halaman...</span>
      {children}
    </Region>
  );
}

export function SkeletonLine({ className = "", style }: SkeletonShapeProps) {
  return (
    <span
      aria-hidden="true"
      className={`desk-skeleton-line ${className}`.trim()}
      style={style}
    />
  );
}

export function SkeletonBlock({ className = "", style }: SkeletonShapeProps) {
  return (
    <span
      aria-hidden="true"
      className={`desk-skeleton-block ${className}`.trim()}
      style={style}
    />
  );
}

export function SkeletonRow({
  children,
  className = "",
  style,
}: SkeletonShapeProps & { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className={`desk-skeleton-row ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}

export function SkeletonWindow({
  title,
  children,
  className = "",
  regionClassName = "",
  rows = 3,
  status = false,
}: {
  title: string;
  children?: ReactNode;
  className?: string;
  regionClassName?: string;
  rows?: number;
  status?: boolean;
}) {
  const content =
    children ??
    Array.from({ length: rows }, (_, index) => (
      <SkeletonRow className="desk-skeleton-window__row" key={index}>
        <SkeletonLine />
      </SkeletonRow>
    ));

  return (
    <SkeletonRegion className={regionClassName}>
      <Window
        className={`desk-skeleton-window ${className}`.trim()}
        headingLevel={null}
        status={
          status ? (
            <SkeletonLine className="desk-skeleton-window__status-line" />
          ) : undefined
        }
        title={title}
      >
        {content}
      </Window>
    </SkeletonRegion>
  );
}
