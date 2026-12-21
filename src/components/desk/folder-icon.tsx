type FolderIconProps = {
  tint: string;
  tabTint?: string;
  size?: number;
};

export function FolderIcon({
  tint,
  tabTint = tint,
  size = 64,
}: FolderIconProps) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height={size}
      viewBox="0 0 64 64"
      width={size}
    >
      <path
        d="M6 17.5h20l5 6h27v29H6z"
        fill={tint}
      />
      {tabTint !== tint ? (
        <path d="M6 17.5h20l5 6H6z" fill={tabTint} />
      ) : null}
      <path
        d="M6 17.5h20l5 6h27v29H6z"
        fill="none"
        stroke="var(--color-ink)"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M6 23.5h52"
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
    </svg>
  );
}
