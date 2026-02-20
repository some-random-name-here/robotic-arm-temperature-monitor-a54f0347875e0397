
        import React, { useState } from "react";
import { Input, Button } from "@heroui/react";
import { MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline";
        export default function SearchBar({ placeholder }) {
  const [value, setValue] = useState("");
        return (
            <div className="flex items-center gap-2 w-full">
    <Input
    labelPlacement="outside-top"
    placeholder={placeholder || 'Search...'}
    value={value}
    onValueChange={setValue}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    classNames={{
    base: "w-full",
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    label: "text-[var(--color-text)]"
    }}
    />
    <Button onPress={() => setValue("")} variant="light" className="rounded-full text-[var(--color-text)]">
    <XMarkIcon className="w-4 h-4 text-[var(--color-text)]" />
    </Button>
    </div>
        );
        }
