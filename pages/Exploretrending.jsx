import PostCard from "../components/PostCard";
import React, { useMemo } from "react";

export default function Exploretrending() {
  const posts = useMemo(
    () => [
      {
        id: "t1",
        author: "Nia",
        authorAvatar: "https://i.pravatar.cc/100?img=18",
        timestamp: "1h",
        content: "Viral UI tip of the day!",
        image: "https://picsum.photos/seed/trend1/800/500",
        likes: 320,
        liked: false,
        comments: 40,
        tags: ["ui", "tips"],
      },
      {
        id: "t2",
        author: "Omar",
        authorAvatar: "https://i.pravatar.cc/100?img=33",
        timestamp: "4h",
        content: "Just launched my new app 🚀",
        image: "",
        likes: 210,
        liked: false,
        comments: 25,
        tags: ["launch"],
      },
    ],
    []
  );

  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
        <section className="w-full">
          <div className="flex flex-col gap-4">
            {posts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
