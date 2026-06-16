import Link from "next/link";
import NoteCard from "@/components/NoteCard";
import CrayonLine from "@/components/CrayonLine";
import { getAllPosts } from "@/lib/posts";
import type { Post } from "@/lib/types";

export default async function Home() {
  let posts: Post[] = [];
  let errorMessage: string | null = null;

  try {
    posts = await getAllPosts();
  } catch (error) {
    errorMessage =
      error instanceof Error
        ? error.message
        : "Could not load notes. Check your Supabase setup.";
  }

  return (
    <div className="flex min-h-[calc(100vh-88px)] items-start justify-start px-4 pb-10 sm:min-h-[calc(100vh-100px)] sm:items-center sm:justify-center sm:px-6 sm:pb-14 md:min-h-[calc(100vh-112px)] md:px-8 md:pb-16">
      <div className="w-full max-w-5xl">
        {errorMessage ? (
          <div className="py-8 text-neutral-600 sm:py-12">
            <p className="mb-2 text-sm sm:text-base">Setup needed: connect Supabase to see your notes.</p>
            <p className="text-sm">{errorMessage}</p>
          </div>
        ) : posts.length === 0 ? (
          <p className="py-8 text-sm text-neutral-600 sm:py-12 sm:text-base">
            No notes yet. Go to <Link href="/write" className="underline">/write</Link> to publish your first one.
          </p>
        ) : (
          <div className="relative flex w-full max-w-4xl gap-2 overflow-visible pl-4 sm:mx-auto sm:gap-4 sm:pl-8 md:gap-6 md:pl-10">
            <div className="relative w-6 shrink-0 self-stretch overflow-visible sm:w-4 md:w-5">
              <CrayonLine className="absolute inset-y-0 left-0" />
            </div>
            <div className="min-w-0 w-full flex-1">
              {posts.map((post) => (
                <NoteCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

