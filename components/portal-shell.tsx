"use client";

import type { ReactNode } from "react";
import { StaffShell } from "./app-shell";
import { ClientLogo } from "./logo";

/* Applies the client's accent colour to everything inside the participant portal. */
export function BrandScope({ children }: { children: ReactNode }) {
  return <div className="theme-client min-h-screen">{children}</div>;
}

/* The participant portal always carries the client's logo. */
export function PortalBrand({ inverted }: { inverted?: boolean }) {
  return <ClientLogo inverted={inverted} />;
}

/* The participant portal uses the same shell as the admin and assessor apps. */
export function PortalShell({ children }: { children: ReactNode }) {
  return <StaffShell role="participant">{children}</StaffShell>;
}
