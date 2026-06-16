import Image from "next/image";
import Link from "next/link";
import { getCardImageClasses, parseImageShape } from "@/lib/imageShape";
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
      className="flex flex-col gap-4 py-6 transition-opacity hover:opacity-80 sm:flex-row sm:items-stretch sm:gap-6 sm:py-8 md:gap-8 md:py-10"
    >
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
      <div className="flex min-w-0 flex-1 flex-col justify-center sm:min-h-40 md:min-h-52">
        <h2 className="text-xl font-bold text-black sm:text-2xl">{post.title}</h2>
        <time
          dateTime={post.created_at}
          className="mt-1.5 block text-xs text-neutral-500 sm:mt-2"
        >
          {formatDate(post.created_at)}
        </time>
        <p className="mt-2 line-clamp-4 text-sm leading-relaxed text-neutral-700 sm:mt-3 sm:line-clamp-5 sm:text-base">
          {post.content}
        </p>
      </div>
    </Link>
  );
}
