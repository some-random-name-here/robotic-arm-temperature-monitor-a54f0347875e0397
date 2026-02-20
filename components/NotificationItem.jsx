
        import React from "react";
import { Card, CardBody, Avatar, Badge, Button } from "@heroui/react";
        export default function NotificationItem({ item }) {
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <CardBody className="p-4 flex items-center justify-between">
    <div className="flex items-center gap-3">
    <Badge content={item.unread ? '!' : ''} color={item.unread ? 'danger' : 'default'}>
    <Avatar src={item.avatar} name={item.title} className="w-9 h-9" />
    </Badge>
    <div>
    <p className="text-sm text-[var(--color-text)] font-medium">{item.title}</p>
    <p className="text-xs text-[var(--color-text)]/70">{item.time}</p>
    </div>
    </div>
    <Button size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">View</Button>
    </CardBody>
    </Card>
        );
        }
