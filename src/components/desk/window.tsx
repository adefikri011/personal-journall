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
  tone?: "pine" | "marigold" | "ink" | "light";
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
  tone,
  action,
  status,
  children,
  as = "section",
  headingLevel = 3,
  className = "",
}: WindowProps) {
  const titleId = useId();
  const Heading = headingLevel === null ? "span" : (`h${headingLevel}` as const);
  const toneColors = {
    pine: ["var(--color-pine)", "var(--color-pine-ink)"],
    marigold: ["var(--color-mark)", "var(--color-ink)"],
    ink: ["var(--color-ink)", "var(--color-pine-ink)"],
    light: ["var(--color-surface)", "var(--color-ink)"],
  } as const;
  const [windowTint, windowTitleColor] = tone
    ? toneColors[tone]
    : [
        tint,
        `var(--color-${titleText === "ink" ? "ink" : "pine-ink"})`,
      ];

  return createElement(
    as,
    {
      "aria-labelledby": titleId,
      className: `desk-window${tone ? ` desk-window--tone-${tone}` : ""} ${className}`.trim(),
      style: {
        "--window-tint": windowTint,
        "--window-title-color": windowTitleColor,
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
