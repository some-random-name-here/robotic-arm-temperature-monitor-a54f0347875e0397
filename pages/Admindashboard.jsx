import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardFooter, CardHeader, Chip, Progress } from "@heroui/react";
import React from "react";

export default function Admindashboard() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {[
      { label: 'Active Users', value: 12840, delta: '+4.2%' },
      { label: 'New Posts', value: 934, delta: '+1.1%' },
      { label: 'Reports', value: 23, delta: '-0.5%' }
      ].map((s, i) => (
      <Card key={i} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-5">
      <div className="flex items-center justify-between mb-2">
      <span className="text-sm text-[var(--color-text)]/70">{s.label}</span>
      <Chip size="sm" className={`rounded-full ${s.delta.includes('+') ? 'bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]' : 'bg-[var(--color-accent)]/15 text-[var(--color-accent)]'}`}>{s.delta}</Chip>
      </div>
      <p className="text-2xl font-semibold text-[var(--color-text)]">{s.value.toLocaleString()}</p>
      <div className="mt-3">
      <Progress value={70} classNames={{indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]'}} aria-label={`Progress for ${s.label}`} />
      </div>
      </CardBody>
      </Card>
      ))}
      </div>

      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5 border-b border-[var(--color-border)] flex items-center gap-2">
      <Cog6ToothIcon className="w-5 h-5 text-[var(--color-text)]" />
      <h3 className="text-[var(--color-text)] font-semibold">Quick Actions</h3>
      </CardHeader>
      <CardBody className="p-5 grid grid-cols-1 md:grid-cols-3 gap-3">
      <Button as="a" href="/admin/moderation" className="rounded-xl bg-[var(--color-primary)] text-[var(--color-text)]">Go to Moderation</Button>
      <Button as="a" href="/admin/users" variant="bordered" className="rounded-xl border-[var(--color-border)] text-[var(--color-text)]">Manage Users</Button>
      <Button as="a" href="/admin/analytics" variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">View Analytics</Button>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
