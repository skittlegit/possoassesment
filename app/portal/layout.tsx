import { BrandScope } from "@/components/portal-shell";

export const metadata = { title: { default: "Assessment portal", template: "%s · Assessment portal" } };

export default function PortalRoot({ children }: LayoutProps<"/portal">) {
  return <BrandScope>{children}</BrandScope>;
}
