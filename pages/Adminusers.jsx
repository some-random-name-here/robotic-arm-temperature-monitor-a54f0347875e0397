import { EllipsisHorizontalIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Button, Card, CardBody, CardHeader, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Input, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from "@heroui/react";
import React, { useMemo } from "react";

export default function Adminusers() {
    const [q, setQ] = React.useState('');
    const users = useMemo(() => ([
      { id: 'a1', name: 'Taylor Kim', handle: 'taylork', avatar: 'https://i.pravatar.cc/100?img=1', role: 'member' },
      { id: 'a2', name: 'Samira Ali', handle: 'samira', avatar: 'https://i.pravatar.cc/100?img=14', role: 'moderator' },
      { id: 'a3', name: 'Chris Wong', handle: 'chrisw', avatar: 'https://i.pravatar.cc/100?img=25', role: 'member' }
    ]), []);
    const filtered = users.filter(u => u.name.toLowerCase().includes(q.toLowerCase()) || u.handle.toLowerCase().includes(q.toLowerCase()));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="mb-4">
      <Input
      aria-label="Search users"
      placeholder="Search users..."
      value={q}
      onValueChange={setQ}
      startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
      classNames={{ inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60' }}
      />
      </div>
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-0">
      <Table aria-label="Users table" className="rounded-2xl overflow-hidden">
      <TableHeader>
      <TableColumn className="text-[var(--color-text)]">USER</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ROLE</TableColumn>
      <TableColumn className="text-[var(--color-text)]">ACTIONS</TableColumn>
      </TableHeader>
      <TableBody>
      {filtered.map((u) => (
      <TableRow key={u.id}>
      <TableCell className="text-[var(--color-text)]">
      <div className="flex items-center gap-3">
      <Avatar src={u.avatar} name={u.name} className="w-8 h-8" />
      <div>
      <p className="text-[var(--color-text)] text-sm font-medium">{u.name}</p>
      <p className="text-[var(--color-text)]/70 text-xs">@{u.handle}</p>
      </div>
      </div>
      </TableCell>
      <TableCell className="text-[var(--color-text)]">{u.role}</TableCell>
      <TableCell>
      <Dropdown>
      <DropdownTrigger>
      <Button isIconOnly variant="light" className="rounded-full text-[var(--color-text)]">
      <EllipsisHorizontalIcon className="w-5 h-5 text-[var(--color-text)]" />
      </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="User actions" classNames={{base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px]'}}>
      <DropdownItem key="role" className="text-[var(--color-text)]">Assign role</DropdownItem>
      <DropdownItem key="suspend" className="text-[var(--color-text)]" color="danger">Suspend</DropdownItem>
      </DropdownMenu>
      </Dropdown>
      </TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
