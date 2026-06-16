import { notFound } from "next/navigation";
import NoteDetail from "@/components/NoteDetail";
import { getPostBySlug } from "@/lib/posts";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function NotePage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return <NoteDetail post={post} />;
}
