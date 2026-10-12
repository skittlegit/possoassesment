import { PortalShell } from "@/components/portal-shell";

export default function PortalSiteLayout({ children }: { children: React.ReactNode }) {
  return <PortalShell>{children}</PortalShell>;
}
