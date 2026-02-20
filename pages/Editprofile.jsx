import { Avatar, Button, Card, CardBody, CardHeader, Input, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Editprofile() {
    const [name, setName] = useState('Alex Carter');
    const [handle, setHandle] = useState('alexcarter');
    const [bio, setBio] = useState('Designer. Creator. Explorer.');
    const avatar = 'https://i.pravatar.cc/150?img=5';
    function resetForm(){
      setName('Alex Carter');
      setHandle('alexcarter');
      setBio('Designer. Creator. Explorer.');
    }
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-5 flex items-center gap-4 border-b border-[var(--color-border)]">
      <Avatar src={avatar} name={name} className="w-12 h-12" />
      <div>
      <h3 className="text-[var(--color-text)] font-semibold">Edit your profile</h3>
      <p className="text-[var(--color-text)]/70 text-sm">Update your information and bio</p>
      </div>
      </CardHeader>
      <CardBody className="p-5 space-y-5">
      <Input label="Name" labelPlacement="outside-top" value={name} onValueChange={setName} classNames={{label: 'text-[var(--color-text)]', inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <Input label="Handle" labelPlacement="outside-top" value={handle} onValueChange={setHandle} classNames={{label: 'text-[var(--color-text)]', inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <Textarea label="Bio" labelPlacement="outside-top" value={bio} onValueChange={setBio} minRows={4} classNames={{label: 'text-[var(--color-text)]', inputWrapper: 'bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl', input: 'text-[var(--color-text)] placeholder:text-[var(--color-text)]/60'}} />
      <div className="flex justify-end gap-2">
      <Button variant="light" className="rounded-full text-[var(--color-text)]" onPress={() => resetForm()}>Cancel</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onPress={() => { /* save */ }}>Save changes</Button>
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
