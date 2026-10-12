import { StaffShell } from "@/components/app-shell";

export const metadata = { title: { default: "Admin", template: "%s · Admin · PossoBuild" } };

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <StaffShell role="admin">{children}</StaffShell>;
}
