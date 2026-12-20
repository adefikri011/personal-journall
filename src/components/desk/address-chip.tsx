import Link from "next/link";

type AddressChipProps = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
};

export function AddressChip({
  href,
  label,
  variant = "primary",
}: AddressChipProps) {
  return (
    <Link
      className={`desk-address-chip desk-address-chip--${variant}`}
      href={href}
    >
      <svg
        aria-hidden="true"
        fill="none"
        focusable="false"
        height="18"
        viewBox="0 0 18 18"
        width="18"
      >
        <path
          d="M4 2.75h6l4 4v8.5H4z"
          stroke="currentColor"
          strokeLinejoin="round"
          strokeWidth="1.5"
        />
        <path
          d="M10 2.75v4h4M6.5 10h5M6.5 12.5h5"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.5"
        />
      </svg>
      <span className="desk-address-chip__label">{label}</span>
      <span className="desk-address-chip__path">{href}</span>
      <span aria-hidden="true" className="desk-address-chip__arrow">
        →
      </span>
    </Link>
  );
}
