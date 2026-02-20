import PostCard from "../components/PostCard";
import PostComposer from "../components/PostComposer";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, CardFooter, Chip, Image } from "@heroui/react";
import React, { useMemo } from "react";

export default function Landing() {
    const posts = useMemo(() => ([
      { id: '1', author: 'Alex Carter', authorAvatar: 'https://i.pravatar.cc/100?img=5', timestamp: '2h', content: 'Loving the vibes here! New shot from today.', image: 'https://picsum.photos/seed/land1/800/500', likes: 12, liked: false, comments: 3, tags: ['vibes','photo'] },
      { id: '2', author: 'Jamie Lee', authorAvatar: 'https://i.pravatar.cc/100?img=11', timestamp: '4h', content: 'Designing a new dashboard layout. Thoughts?', image: 'https://picsum.photos/seed/land2/800/500', likes: 45, liked: true, comments: 8, tags: ['design','ui'] },
      { id: '3', author: 'Priya Singh', authorAvatar: 'https://i.pravatar.cc/100?img=15', timestamp: '1d', content: 'Weekend hike recommendations?', image: '', likes: 7, liked: false, comments: 2, tags: ['hiking','weekend'] }
    ]), []);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="w-full">
      <div className="rounded-2xl p-8 md:p-14 bg-[var(--color-surface)]/70 backdrop-blur-md border border-[var(--color-border)] shadow-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[var(--color-background)]/40" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
      <div className="space-y-5">
      <Chip size="sm" className="rounded-full bg-[var(--color-primary)]/20 text-[var(--color-primary)] w-fit">Social Web App</Chip>
      <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-[var(--color-text)]">Connect, share, and grow your community</h1>
      <p className="text-[var(--color-text)]/80 text-base">A modern social platform for creators and communities. Share updates, follow people you admire, and discover trending content tailored to you.</p>
      <div className="flex flex-wrap gap-3 pt-2">
      <Button as="a" href="/auth/signup" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] px-6 py-2">
      Get started
      <ArrowRightIcon className="ml-2 w-4 h-4 text-[var(--color-text)]" />
      </Button>
      <Button as="a" href="/explore" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-6 py-2">
      Explore
      </Button>
      </div>
      </div>
      <Card className="rounded-2xl bg-[var(--color-background)]/60 border border-[var(--color-border)]">
      <CardBody className="p-4 grid grid-cols-3 gap-3">
      {[
      "https://pixabay.com/get/g003c179da354f4d05aa38bc8eadea97926c296f1254f3fdb261eee386fdc68ec0ec7b9b58da98e8f6ae8822cbcdde4a9_640.jpg",
      "https://pixabay.com/get/g46d07a5bd845fc44e8e7aaa63a36c390ac3c238696dfc346566e739a51fe51ff1e0d09c02c158b4d0c9696c7bd9536ab_640.jpg",
      "https://pixabay.com/get/g022f9891d00994daa51ee5d8759e1ac389e8a937addec3d8d3b72066ff7c92af9a012a7688a695d606811cce1b335f08_640.jpg",
      "https://pixabay.com/get/g0523c0232fb662da8eb26b3e431f0b62ffe4e8cea73b94ff197c89ac0644a210bc43fd405b9b755d0853dd9ff296f2801b6e31ae30a7650a093c665cf22e1273_640.jpg",
      "https://pixabay.com/get/g8bc2f20ff6f1d373016953846c9363966071b2ed8ad15b0908f84f835c550ca0a1f8edb277d69ff998ac794260d92bfe339a9969c3d04d8caaea328abd08ef33_640.jpg",
      "https://pixabay.com/get/gbff24ce31a5411015ba2ebb1aee7377361988d046311b335702c7d5b6b466eaf8c438bf7c16d5640e0925085f1de9c7f_640.jpg"
      ].map((src, idx) => (
      <Image key={idx} src={src} alt="social preview" className="w-full h-28 object-cover rounded-xl" removeWrapper />
      ))}
      </CardBody>
      <CardFooter className="px-4 pb-4">
      <p className="text-xs text-[var(--color-text)]/70">Real people. Real communities. Real conversations.</p>
      </CardFooter>
      </Card>
      </div>
      </div>
      </section>
  <section className="w-full">
      <PostComposer />
      </section>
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
