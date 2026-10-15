"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/components/providers";
import { Button, Field, Input, Modal, PageHeader, Select, TabNav } from "@/components/ui";
import { TOOLS } from "@/lib/data";

export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  const { toast } = useApp();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState("Tool template");
  const [name, setName] = useState("");
  const close = () => {
    setOpen(false);
    setName("");
  };
  return (
    <>
      <PageHeader
        title="Library"
        description="Reusable content shared across clients: tool templates, competency frameworks and report templates. Engagements use a versioned copy."
        actions={
          <Button variant="primary" icon={Plus} onClick={() => setOpen(true)}>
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
      <Modal
        open={open}
        onClose={close}
        title="New template"
        description="Starts as a draft. Nothing changes in live engagements until you publish and they adopt the new version."
        footer={
          <>
            <Button onClick={close}>Cancel</Button>
            <Button
              variant="primary"
              disabled={!name.trim()}
              onClick={() => {
                toast(`Draft created: ${name.trim()}`);
                close();
              }}
            >
              Create draft
            </Button>
          </>
        }
      >
        <div className="grid gap-4">
          <Field label="Type">
            <Select value={kind} onChange={(e) => setKind(e.target.value)}>
              <option>Tool template</option>
              <option>Competency</option>
              <option>Report template</option>
            </Select>
          </Field>
          <Field label="Name">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder={kind === "Competency" ? "e.g. Commercial Acumen" : kind === "Report template" ? "e.g. Development report · short" : "e.g. Retail case study"} autoFocus />
          </Field>
          {kind === "Tool template" && (
            <Field label="Start from">
              <Select>
                <option>Blank</option>
                {TOOLS.map((t) => (
                  <option key={t.id}>Copy of {t.name}</option>
                ))}
              </Select>
            </Field>
          )}
        </div>
      </Modal>
    </>
  );
}
