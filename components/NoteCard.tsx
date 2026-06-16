import Image from "next/image";
import Link from "next/link";
import { getCardImageClasses, getCardImageSlotClasses, parseImageShape } from "@/lib/imageShape";
import { formatDate } from "@/lib/utils";
import type { Post } from "@/lib/types";

type NoteCardProps = {
  post: Post;
};

export default function NoteCard({ post }: NoteCardProps) {
  const shape = parseImageShape(post.image_shape);

  return (
    <Link
      href={`/notes/${post.slug}`}
      className="flex w-full flex-col gap-4 py-6 text-left transition-opacity hover:opacity-80 sm:flex-row sm:items-stretch sm:gap-6 sm:py-8 md:gap-8 md:py-10"
    >
      <div className={getCardImageSlotClasses()}>
        <div className={getCardImageClasses(shape)}>
          {post.image_url ? (
            <Image
              src={post.image_url}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 160px, (max-width: 768px) 224px, 288px"
            />
          ) : null}
        </div>
      </div>
      <div className="flex min-w-0 w-full flex-col sm:h-48 sm:max-w-sm sm:flex-1 md:h-56 md:max-w-md">
        <h2 className="shrink-0 text-xl font-bold text-black sm:text-2xl">
          {post.title}
        </h2>
        <time
          dateTime={post.created_at}
          className="mt-1.5 block text-xs text-neutral-500 sm:mt-2"
        >
          {formatDate(post.created_at)}
        </time>
        <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-neutral-700 sm:mt-3 sm:text-base">
          {post.content}
        </p>
        <span className="mt-auto shrink-0 pt-2 text-xs font-medium text-neutral-900 underline underline-offset-2 sm:pt-3 sm:text-sm">
          Read more
        </span>
      </div>
    </Link>
  );
}
