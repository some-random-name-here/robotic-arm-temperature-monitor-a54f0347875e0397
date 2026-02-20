
        import React, { useState } from "react";
import { Card, CardHeader, CardBody, Textarea, Input, Button, Avatar, Chip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { PhotoIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
        export default function PostComposer({}) {
  const [content, setContent] = useState("");
  const [visibility, setVisibility] = useState("Public");
  const [image, setImage] = useState("");
  const urlPlaceholder = "https://picsum.photos/seed/post/800/600";

  const handleSubmit = () => {
  // Placeholder submit
  setContent("");
  setImage("");
  };
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-primary">
    <CardHeader className="p-4 flex items-center gap-3">
    <Avatar name="You" className="w-9 h-9" />
    <span className="text-sm font-semibold text-[var(--color-text)]">Create a post</span>
    </CardHeader>
    <CardBody className="p-4 pt-0 space-y-4">
    <Textarea
    labelPlacement="outside"
    placeholder="What's happening?"
    value={content}
    onValueChange={setContent}
    minRows={3}
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60"
    }}
    />
    <div className="flex items-center gap-3 justify-between">
    <div className="flex items-center gap-2">
    <Button variant="light" className="rounded-full text-[var(--color-text)]" onPress={() => setImage(urlPlaceholder)}>
    <div className="flex items-center gap-2">
    <PhotoIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">Add image</span>
    </div>
    </Button>
    {image && <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Image attached</Chip>}
    </div>
    <Dropdown>
    <DropdownTrigger>
    <Button variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
    <div className="flex items-center gap-2">
    <span className="text-sm text-[var(--color-primary)]">{visibility}</span>
    <ChevronDownIcon className="w-4 h-4 text-[var(--color-primary)]" />
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Visibility" onAction={(key) => setVisibility(String(key))} classNames={{base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[160px]"}}>
    <DropdownItem key="Public" className="text-[var(--color-text)]">Public</DropdownItem>
    <DropdownItem key="Friends" className="text-[var(--color-text)]">Friends</DropdownItem>
    <DropdownItem key="Private" className="text-[var(--color-text)]">Private</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    <Button onPress={handleSubmit} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6">Post</Button>
    </div>
    </CardBody>
    </Card>
        );
        }
