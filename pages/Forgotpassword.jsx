import { Button, Card, CardBody, CardHeader, Input } from "@heroui/react";
import React, { useState } from "react";

export default function Forgotpassword() {
    const [email, setEmail] = useState('');
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-6 border-b border-[var(--color-border)]">
      <h2 className="text-[var(--color-text)] font-semibold">Reset your password</h2>
      </CardHeader>
      <CardBody className="p-6 space-y-4">
      <Input label="Email" labelPlacement="outside-top" value={email} onValueChange={setEmail} type="email" classNames={{label: 'text-[var(--color-text)]', inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] w-full">Send reset link</Button>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
