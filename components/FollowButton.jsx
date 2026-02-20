
        import React, { useState } from "react";
import { Button, Chip } from "@heroui/react";
        export default function FollowButton({ initialFollowing }) {
  const [following, setFollowing] = useState(initialFollowing || false);
        return (
            <div className="flex items-center gap-2">
    <Button onPress={() => setFollowing((v) => !v)} className={`rounded-full px-4 ${following ? 'bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]' : 'bg-[var(--color-primary)] text-[var(--color-text)]'}`}>
    {following ? 'Following' : 'Follow'}
    </Button>
    {following && <Chip size="sm" className="rounded-full bg-[var(--color-secondary)]/20 text-[var(--color-secondary)]">Thanks!</Chip>}
    </div>
        );
        }
