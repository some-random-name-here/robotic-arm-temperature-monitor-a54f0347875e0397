
        import React, { useMemo, useState } from "react";
import { Card, CardHeader, CardBody, CardFooter, Avatar, Image, Button, Chip, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem } from "@heroui/react";
import { HeartIcon, ChatBubbleLeftIcon, PaperAirplaneIcon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline";
        export default function PostCard({ post }) {
  const [liked, setLiked] = useState(post.liked || false);
  const [likeCount, setLikeCount] = useState(post.likes || 0);
  const [showComments, setShowComments] = useState(false);

  const toggleLike = () => {
  setLiked((v) => !v);
  setLikeCount((c) => (liked ? Math.max(0, c - 1) : c + 1));
  };
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-primary overflow-hidden">
    <CardHeader className="flex items-center justify-between p-4">
    <div className="flex items-center gap-3">
    <Avatar src={post.authorAvatar} name={post.author} className="w-9 h-9" />
    <div className="flex flex-col">
    <span className="text-[var(--color-text)] text-sm font-semibold">{post.author}</span>
    <span className="text-[var(--color-text)]/70 text-xs">{post.timestamp}</span>
    </div>
    </div>
    <Dropdown>
    <DropdownTrigger>
    <Button isIconOnly variant="light" className="rounded-full text-[var(--color-text)]">
    <EllipsisHorizontalIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="Post actions" classNames={{base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[180px]"}}>
    <DropdownItem key="share" className="text-[var(--color-text)]">Share</DropdownItem>
    <DropdownItem key="report" className="text-[var(--color-text)]" color="danger">Report</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </CardHeader>
    {post.image && (
    <div className="px-4 pb-2">
    <Image src={post.image} alt={post.title || 'post image'} className="w-full h-64 object-cover rounded-xl" removeWrapper />
    </div>
    )}
    <CardBody className="px-4 py-2">
    <p className="text-[var(--color-text)] text-sm leading-relaxed">{post.content}</p>
    {post.tags && post.tags.length > 0 && (
    <div className="mt-3 flex flex-wrap gap-2">
    {post.tags.map((t, idx) => (
    <Chip key={idx} size="sm" variant="flat" className="rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)]">#{t}</Chip>
    ))}
    </div>
    )}
    </CardBody>
    <CardFooter className="px-4 py-3 flex items-center justify-between">
    <div className="flex items-center gap-3">
    <Button onPress={toggleLike} variant="light" className={`rounded-full px-3 text-[var(--color-text)] ${liked ? 'bg-[var(--color-primary)]/10' : ''}`}> 
    <div className="flex items-center gap-2">
    <HeartIcon className={`w-5 h-5 ${liked ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`} />
    <span className={`text-sm ${liked ? 'text-[var(--color-primary)]' : 'text-[var(--color-text)]'}`}>{likeCount}</span>
    </div>
    </Button>
    <Button onPress={() => setShowComments((v) => !v)} variant="light" className="rounded-full px-3 text-[var(--color-text)]">
    <div className="flex items-center gap-2">
    <ChatBubbleLeftIcon className="w-5 h-5 text-[var(--color-text)]" />
    <span className="text-sm text-[var(--color-text)]">{post.comments} Comments</span>
    </div>
    </Button>
    </div>
    <Button variant="flat" className="rounded-full bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
    <div className="flex items-center gap-2">
    <PaperAirplaneIcon className="w-4 h-4 text-[var(--color-primary)]" />
    <span className="text-sm text-[var(--color-primary)]">Share</span>
    </div>
    </Button>
    </CardFooter>
    {showComments && (
    <div className="px-4 pb-4">
    <div className="rounded-xl border border-[var(--color-border)] p-3 bg-[var(--color-background)]/60">
    <span className="text-xs text-[var(--color-text)]/70">Comments coming soon...</span>
    </div>
    </div>
    )}
    </Card>
        );
        }
