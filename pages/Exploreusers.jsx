import FollowButton from "../components/FollowButton";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Card, CardBody, Input } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Exploreusers() {
    const [query, setQuery] = useState('');
    const users = useMemo(() => ([
      { id: 'u1', name: 'Taylor Kim', handle: 'taylork', avatar: 'https://i.pravatar.cc/100?img=1' },
      { id: 'u2', name: 'Samira Ali', handle: 'samira', avatar: 'https://i.pravatar.cc/100?img=14' },
      { id: 'u3', name: 'Chris Wong', handle: 'chrisw', avatar: 'https://i.pravatar.cc/100?img=25' },
      { id: 'u4', name: 'Jordan Diaz', handle: 'jordand', avatar: 'https://i.pravatar.cc/100?img=30' }
    ]), []);
    const filtered = users.filter(u => u.name.toLowerCase().includes(query.toLowerCase()) || u.handle.toLowerCase().includes(query.toLowerCase()));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="mb-4">
      <Input
      aria-label="Search users"
      placeholder="Search people..."
      value={query}
      onValueChange={setQuery}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }}
      />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {filtered.map((u) => (
      <Card key={u.id} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
      <Avatar src={u.avatar} name={u.name} className="w-10 h-10" />
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">{u.name}</p>
      <p className="text-[var(--color-text)]/70 text-xs">@{u.handle}</p>
      </div>
      </div>
      <FollowButton initialFollowing={false} />
      </CardBody>
      </Card>
      ))}
      </div>
      </section>
      </div>
    </div>
  );
}
