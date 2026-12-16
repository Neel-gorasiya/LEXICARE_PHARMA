"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The public header, footer and page scripts. The admin portal has its own frame. */
export function PublicOnly({ children }: { children: ReactNode }) {
  return /^\/admin(\/|$)/.test(usePathname()) ? null : children;
}
