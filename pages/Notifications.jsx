import NotificationItem from "../components/NotificationItem";
import React, { useMemo } from "react";

export default function Notifications() {
    const items = useMemo(() => ([
      { id: 'n1', title: 'Jamie liked your post', time: '2m ago', unread: true, avatar: 'https://i.pravatar.cc/100?img=12' },
      { id: 'n2', title: 'Taylor started following you', time: '1h ago', unread: true, avatar: 'https://i.pravatar.cc/100?img=1' },
      { id: 'n3', title: 'Chris commented on your photo', time: '3h ago', unread: false, avatar: 'https://i.pravatar.cc/100?img=25' }
    ]), []);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="flex items-center justify-between mb-3">
      <h2 className="text-lg font-semibold text-[var(--color-text)]">Recent</h2>
      </div>
      <div className="flex flex-col gap-3">
      {items.map((it) => <NotificationItem key={it.id} item={it} />)}
      </div>
      </section>
      </div>
    </div>
  );
}
