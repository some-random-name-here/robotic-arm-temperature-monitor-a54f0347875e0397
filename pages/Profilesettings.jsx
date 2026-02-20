import { Button, Card, CardBody, CardHeader, Chip, Input, Switch } from "@heroui/react";
import React, { useState } from "react";

export default function Profilesettings() {
    const [isPrivate, setIsPrivate] = useState(false);
    const [emailNotif, setEmailNotif] = useState(true);
    const [displayName, setDisplayName] = useState('Alex Carter');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5 border-b border-[var(--color-border)]">
      <h3 className="text-[var(--color-text)] font-semibold">Account Settings</h3>
      <p className="text-[var(--color-text)]/70 text-sm">Manage your preferences</p>
      </CardHeader>
      <CardBody className="p-5 space-y-5">
      <div className="flex items-center justify-between">
      <span className="text-sm text-[var(--color-text)]">Private account</span>
      <Switch isSelected={isPrivate} onValueChange={setIsPrivate} aria-label="Private account" />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-sm text-[var(--color-text)]">Email notifications</span>
      <Switch isSelected={emailNotif} onValueChange={setEmailNotif} aria-label="Email notifications" />
      </div>
      <Input label="Display name" labelPlacement="outside-top" value={displayName} onValueChange={setDisplayName} classNames={{label: 'text-[var(--color-text)]', inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <div className="flex justify-end">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Save</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
