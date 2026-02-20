import PostCard from "../components/PostCard";
import ProfileHeader from "../components/ProfileHeader";
import { Button, Card, CardBody, Tab, Tabs } from "@heroui/react";
import React from "react";

export default function Profile() {
    const profile = {
      name: 'Alex Carter',
      handle: 'alexcarter',
      avatar: 'https://i.pravatar.cc/150?img=5',
      followers: 1280,
      following: 342
    };
    const posts = [
      { id: 'p1', author: 'Alex Carter', authorAvatar: 'https://i.pravatar.cc/100?img=5', timestamp: '3h', content: 'Throwback to last summer!', image: 'https://picsum.photos/seed/profile1/800/500', likes: 88, liked: false, comments: 12, tags: ['summer','travel'] },
      { id: 'p2', author: 'Alex Carter', authorAvatar: 'https://i.pravatar.cc/100?img=5', timestamp: '1d', content: 'Minimal UI thoughts', image: '', likes: 21, liked: true, comments: 5, tags: ['ui','thoughts'] }
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <ProfileHeader profile={profile} />
      </section>
  <section className="w-full">
      <Tabs
      classNames={{
      tabList: "bg-[var(--color-surface)]/70 rounded-xl p-1",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}
      >
      <Tab key="posts" title="Posts">
      <div className="flex flex-col gap-4">
      {posts.map((p) => <PostCard key={p.id} post={p} />)}
      <div className="flex justify-center pt-2">
      <Button variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">Load more</Button>
      </div>
      </div>
      </Tab>
      <Tab key="likes" title="Likes">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="p-6">
      <p className="text-[var(--color-text)] text-sm">No liked posts yet.</p>
      </CardBody>
      </Card>
      </Tab>
      </Tabs>
      </section>
      </div>
    </div>
  );
}
