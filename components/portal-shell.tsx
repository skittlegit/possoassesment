"use client";

import type { ReactNode } from "react";
import { StaffShell } from "./app-shell";
import { ClientLogo, Logo } from "./logo";
import { useApp } from "./providers";
import { cn } from "./ui";

/* Applies the client's accent colour to everything inside the participant portal. */
export function BrandScope({ children }: { children: ReactNode }) {
  const { branding } = useApp();
  return <div className={cn("min-h-screen", branding && "theme-client")}>{children}</div>;
}

/* The tenant's logo when branding is on, otherwise PossoBuild's. */
export function PortalBrand({ inverted }: { inverted?: boolean }) {
  const { branding } = useApp();
  return branding ? <ClientLogo inverted={inverted} /> : <Logo className={inverted ? "text-white" : "text-zinc-950"} />;
}

/* The participant portal uses the same shell as the admin and assessor apps. */
export function PortalShell({ children }: { children: ReactNode }) {
  return <StaffShell role="participant">{children}</StaffShell>;
}
