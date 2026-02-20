import { Button, Card, CardBody, Chip } from "@heroui/react";
import React from "react";

export default function Authgateway() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)]/80 border border-[var(--color-border)] shadow-primary">
      <CardBody className="p-8 text-center space-y-4">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)]">Social Web App</Chip>
      <h1 className="text-3xl font-bold text-[var(--color-text)]">Welcome to Social Web App</h1>
      <p className="text-[var(--color-text)]/80 text-sm">Log in or create an account to continue</p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
      <Button as="a" href="/auth/login" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Log In</Button>
      <Button as="a" href="/auth/signup" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-6">Sign Up</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
