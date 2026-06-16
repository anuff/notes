import Image from "next/image";
import type { Post } from "@/lib/types";

type NoteDetailProps = {
  post: Post;
};

export default function NoteDetail({ post }: NoteDetailProps) {
  return (
    <article className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12">
      {post.image_url ? (
        <div className="relative mb-6 aspect-[2/1] w-full overflow-hidden bg-neutral-200 sm:mb-8 md:mb-10">
          <Image
            src={post.image_url}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
            priority
          />
        </div>
      ) : null}
      <h1 className="mb-4 text-left text-2xl font-bold text-black sm:mb-6 sm:text-3xl">
        {post.title}
      </h1>
      <div className="w-full whitespace-pre-wrap text-left text-sm leading-relaxed text-neutral-800 sm:text-base">
        {post.content}
      </div>
    </article>
  );
}
