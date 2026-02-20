import { Button, Card, CardBody, CardFooter, CardHeader, Chip, Textarea } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Adminmoderation() {
    const [notes, setNotes] = useState({});
    const items = useMemo(() => ([
      { id: 'r1', reason: 'Abusive language', content: 'This is unacceptable...', time: '10m ago' },
      { id: 'r2', reason: 'Spam', content: 'Buy now at cheap prices!', time: '1h ago' }
    ]), []);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="flex flex-col gap-4">
      {items.map((it) => (
      <Card key={it.id} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5 border-b border-[var(--color-border)] flex items-center justify-between">
      <div className="flex items-center gap-2">
      <Chip size="sm" className="rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">Reported</Chip>
      <span className="text-sm text-[var(--color-text)]">{it.reason}</span>
      </div>
      <span className="text-xs text-[var(--color-text)]/70">{it.time}</span>
      </CardHeader>
      <CardBody className="p-5 space-y-3">
      <p className="text-[var(--color-text)] text-sm">{it.content}</p>
      <Textarea label="Moderator note" labelPlacement="outside-top" value={notes[it.id] || ''} onValueChange={(v) => setNotes((s) => ({...s, [it.id]: v}))} classNames={{label: 'text-[var(--color-text)]', inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      </CardBody>
      <CardFooter className="p-5 flex items-center justify-end gap-2">
      <Button variant="bordered" className="rounded-full border-[var(--color-border)] text-[var(--color-text)]">Reject</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Approve</Button>
      </CardFooter>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
