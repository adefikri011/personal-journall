import {
  createElement,
  useId,
  type CSSProperties,
  type ReactNode,
} from "react";

type WindowProps = {
  title: string;
  tint?: string;
  titleText?: "ink" | "pine";
  action?: ReactNode;
  status?: ReactNode;
  children: ReactNode;
  as?: "article" | "div" | "section";
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6 | null;
  className?: string;
};

export function Window({
  title,
  tint = "var(--color-pine)",
  titleText = "pine",
  action,
  status,
  children,
  as = "section",
  headingLevel = 3,
  className = "",
}: WindowProps) {
  const titleId = useId();
  const Heading = headingLevel === null ? "span" : (`h${headingLevel}` as const);

  return createElement(
    as,
    {
      "aria-labelledby": titleId,
      className: `desk-window ${className}`.trim(),
      style: {
        "--window-tint": tint,
        "--window-title-color": `var(--color-${titleText === "ink" ? "ink" : "pine-ink"})`,
      } as CSSProperties,
    },
    <>
      <header className="desk-window__bar">
        <div className="desk-window__identity">
          <span aria-hidden="true" className="desk-window__dots">
            <span />
            <span />
            <span />
          </span>
          <Heading className="desk-window__title" id={titleId}>
            {title}
          </Heading>
        </div>
        {action ? <div className="desk-window__action">{action}</div> : null}
      </header>
      <div className="desk-window__content">{children}</div>
      {status !== undefined ? (
        <div className="desk-window__status">{status}</div>
      ) : null}
    </>,
  );
}
