import { Card, CardBody, CardHeader, Chip, Progress, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React from "react";

export default function Adminanalytics() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5 border-b border-[var(--color-border)]">
      <h3 className="text-[var(--color-text)] font-semibold">Engagement Overview</h3>
      </CardHeader>
      <CardBody className="p-5 space-y-4">
      <div>
      <div className="flex items-center justify-between mb-2">
      <span className="text-sm text-[var(--color-text)]/80">Daily Active Users</span>
      <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">+3.4%</Chip>
      </div>
      <Progress value={78} classNames={{indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]'}} aria-label="DAU" />
      </div>
      <div>
      <div className="flex items-center justify-between mb-2">
      <span className="text-sm text-[var(--color-text)]/80">Posts per User</span>
      <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">+1.8%</Chip>
      </div>
      <Progress value={42} classNames={{indicator: 'bg-[var(--color-primary)]', track: 'bg-[var(--color-border)]'}} aria-label="Posts/User" />
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5 border-b border-[var(--color-border)]">
      <h3 className="text-[var(--color-text)] font-semibold">Top Creators</h3>
      </CardHeader>
      <CardBody className="p-0">
      <Table aria-label="Top creators table">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">CREATOR</TableColumn>
      <TableColumn className="text-[var(--color-text)]">POSTS</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ENGAGEMENT</TableColumn>
      </TableHeader>
      <TableBody>
      {[
      { id: 'tc1', name: 'Jamie Lee', posts: 120, engagement: '92%' },
      { id: 'tc2', name: 'Alex Carter', posts: 88, engagement: '85%' }
      ].map((r) => (
      <TableRow key={r.id}>
      <TableCell className="text-[var(--color-text)]">{r.name}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.posts}</TableCell>
      <TableCell className="text-[var(--color-text)]">{r.engagement}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}
