
        import React, { useState } from "react";
import { Card, CardBody, Avatar, Button, Chip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { PencilIcon } from "@heroicons/react/24/outline";
        export default function ProfileHeader({ profile }) {
  const [following, setFollowing] = useState(false);
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <CardBody className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    <div className="flex items-center gap-4">
    <Avatar src={profile?.avatar} name={profile?.name || 'User'} className="w-16 h-16" />
    <div>
    <h2 className="text-xl font-semibold text-[var(--color-text)]">{profile?.name || 'Username'}</h2>
    <p className="text-sm text-[var(--color-text)]/70">@{profile?.handle || 'handle'}</p>
    <div className="mt-2 flex flex-wrap gap-2">
    <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{profile?.followers || 0} Followers</Chip>
    <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">{profile?.following || 0} Following</Chip>
    </div>
    </div>
    </div>
    <div className="flex items-center gap-2">
    <Button onPress={() => setFollowing((v) => !v)} className={`rounded-full px-5 ${following ? 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]' : 'bg-[var(--color-primary)] text-[var(--color-text)]'}`}>
    {following ? 'Following' : 'Follow'}
    </Button>
    <Dropdown>
    <DropdownTrigger>
    <Button variant="light" className="rounded-full text-[var(--color-text)]">
    <div className="flex items-center gap-2">
    <PencilIcon className="w-4 h-4 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">More</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Profile actions" classNames={{base: 'bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px]'}}>
    <DropdownItem key="edit" className="text-[var(--color-text)]">Edit Profile</DropdownItem>
    <DropdownItem key="message" className="text-[var(--color-text)]">Message</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </div>
    </CardBody>
    </Card>
        );
        }
