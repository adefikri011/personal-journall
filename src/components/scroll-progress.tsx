"use client";

import { usePathname } from "next/navigation";

export function ScrollProgress() {
  const pathname = usePathname();

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return null;
  }

  return <div aria-hidden="true" className="scroll-progress" />;
}
