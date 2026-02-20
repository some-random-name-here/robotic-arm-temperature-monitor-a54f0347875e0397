import PostComposer from "../components/PostComposer";
import React from "react";

export default function Createpost() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <PostComposer />
      </section>
      </div>
    </div>
  );
}
