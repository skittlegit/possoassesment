"use client";

import { Plus } from "lucide-react";
import { Button, PageHeader, TabNav } from "@/components/ui";

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageHeader
        title="Library"
        description="Reusable content shared across clients: tool templates, competency frameworks and report templates. Engagements use a versioned copy."
        actions={
          <Button variant="primary" icon={Plus}>
            New template
          </Button>
        }
      />
      <TabNav
        items={[
          { href: "/admin/library", label: "Tool templates", exact: true },
          { href: "/admin/library/competencies", label: "Competencies" },
          { href: "/admin/library/reports", label: "Report templates" },
        ]}
      />
      {children}
    </>
  );
}
