"use client";

import { Send } from "lucide-react";
import { useState } from "react";
import { Button, Input, Modal } from "./ui";

type Msg = { from: "agent" | "me"; text: string };

/* Live-chat window opened from the help pages. Replies are canned in the prototype. */
export function SupportChat({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "agent", text: "Hi, this is Neha from PossoBuild support. What can I help you with?" }]);
  const [text, setText] = useState("");
  const send = () => {
    const t = text.trim();
    if (!t) return;
    setText("");
    setMsgs((m) => [...m, { from: "me", text: t }]);
    setTimeout(() => setMsgs((m) => [...m, { from: "agent", text: "Thanks, I'm looking into that now. If it's about an assessment in progress, your time is paused while we talk." }]), 900);
  };
  return (
    <Modal open={open} onClose={onClose} title="Support chat" description="Mon–Sat, 8:00–20:00 IST · replies in under 5 minutes" width={460}>
      <div className="flex h-72 flex-col gap-2 overflow-y-auto">
        {msgs.map((m, i) => (
          <div key={i} className={m.from === "me" ? "max-w-[80%] self-end rounded-2xl rounded-br-md bg-zinc-900 px-3.5 py-2 text-[13.5px] text-white" : "max-w-[80%] self-start rounded-2xl rounded-bl-md bg-zinc-100 px-3.5 py-2 text-[13.5px] text-zinc-800"}>
            {m.text}
          </div>
        ))}
      </div>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" autoFocus />
        <Button type="submit" variant="primary" icon={Send} disabled={!text.trim()}>
          Send
        </Button>
      </form>
    </Modal>
  );
}
