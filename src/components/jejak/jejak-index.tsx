"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export type JejakIndexItem = {
  id: string;
  label: string;
  year: number;
  milestoneCount: number;
  photoCount: number;
};

type JejakIndexProps = {
  items: JejakIndexItem[];
};

export function JejakIndex({ items }: JejakIndexProps) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    if (items.length === 0) {
      return;
    }

    const targets = items
      .map(({ id }) => document.getElementById(id))
      .filter((target): target is HTMLElement => target !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (first, second) =>
              Math.abs(first.boundingClientRect.top) -
              Math.abs(second.boundingClientRect.top),
          )[0];

        if (visible) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-15% 0px -70% 0px", threshold: [0, 0.25, 0.5] },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) {
    return null;
  }

  return (
    <>
      <nav aria-label="Indeks bulan Jejak" className="jejak-index__rail">
        <p>Indeks</p>
        <ol>
          {items.map((item) => (
            <li key={item.id}>
              <Link
                aria-current={activeId === item.id ? "location" : undefined}
                href={`#${item.id}`}
              >
                <span>{item.label}</span>
                <span className="numeric">
                  {item.milestoneCount} · {item.photoCount}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
      <details className="jejak-index__details">
        <summary>Lompat ke bulan</summary>
        <nav aria-label="Indeks bulan Jejak">
          <ol>
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  aria-current={activeId === item.id ? "location" : undefined}
                  href={`#${item.id}`}
                >
                  {item.label} · {item.milestoneCount} milestones ·{" "}
                  {item.photoCount} foto
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    </>
  );
}
