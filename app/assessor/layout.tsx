import { StaffShell } from "@/components/app-shell";

export const metadata = { title: { default: "Assessor", template: "%s · Assessor · PossoBuild" } };

export default function AssessorLayout({ children }: LayoutProps<"/assessor">) {
  return <StaffShell role="assessor">{children}</StaffShell>;
}
