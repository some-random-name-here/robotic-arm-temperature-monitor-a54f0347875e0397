import FollowButton from "../components/FollowButton";
import PostCard from "../components/PostCard";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { Avatar, Card, CardBody, Input, Tab, Tabs } from "@heroui/react";
import React, { useMemo, useState } from "react";

export default function Explore() {
  const [query, setQuery] = useState("");

  const posts = useMemo(
    () => [
      {
        id: "e1",
        author: "Jamie",
        authorAvatar: "https://i.pravatar.cc/100?img=9",
        timestamp: "1h",
        content: "Depth-of-field experiment 📷",
        image: "https://picsum.photos/seed/explore1/800/500",
        likes: 120,
        liked: false,
        comments: 14,
        tags: ["photo", "art"],
      },
      {
        id: "e2",
        author: "Marcos",
        authorAvatar: "https://i.pravatar.cc/100?img=22",
        timestamp: "5h",
        content: "CSS variables are underrated",
        image: "",
        likes: 60,
        liked: false,
        comments: 9,
        tags: ["css", "web"],
      },
    ],
    []
  );

  const filteredPosts = posts.filter((p) =>
    p.content.toLowerCase().includes(query.toLowerCase())
  );

  const people = useMemo(
    () => [
      {
        id: "u1",
        name: "Taylor Kim",
        handle: "taylork",
        avatar: "https://i.pravatar.cc/100?img=1",
      },
      {
        id: "u2",
        name: "Samira Ali",
        handle: "samira",
        avatar: "https://i.pravatar.cc/100?img=14",
      },
      {
        id: "u3",
        name: "Chris Wong",
        handle: "chrisw",
        avatar: "https://i.pravatar.cc/100?img=25",
      },
    ],
    []
  );

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="w-full">
          <div className="mb-4">
            <Input
              aria-label="Search explore"
              placeholder="Search posts or people..."
              value={query}
              onValueChange={setQuery}
              startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
              classNames={{
                inputWrapper:
                  "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
                input:
                  "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
              }}
            />
          </div>

          <Tabs
            classNames={{
              tabList: "bg-[var(--color-surface)]/70 rounded-xl p-1",
              cursor: "bg-[var(--color-primary)] rounded-lg",
              tab: "rounded-lg text-[var(--color-text)]",
              tabContent: "group-data-[selected=true]:text-[var(--color-text)]",
            }}
          >
            <Tab key="trending" title="Trending">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredPosts.map((p) => (
                  <PostCard key={p.id} post={p} />
                ))}
              </div>
            </Tab>

            <Tab key="people" title="People">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {people.map((u) => (
                  <Card
                    key={u.id}
                    className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]"
                  >
                    <CardBody className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar src={u.avatar} name={u.name} className="w-10 h-10" />
                        <div>
                          <p className="text-[var(--color-text)] text-sm font-medium">
                            {u.name}
                          </p>
                          <p className="text-[var(--color-text)]/70 text-xs">@{u.handle}</p>
                        </div>
                      </div>
                      <FollowButton initialFollowing={false} />
                    </CardBody>
                  </Card>
                ))}
              </div>
            </Tab>
          </Tabs>
        </section>
      </div>
    </div>
  );
}
