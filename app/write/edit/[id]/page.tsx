import { notFound } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { getPostById } from "@/lib/posts";
import EditPageClient from "./EditPageClient";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: PageProps) {
  const { id } = await params;
  const authenticated = await isAuthenticated();
  const post = authenticated ? await getPostById(id) : null;

  if (authenticated && !post) {
    notFound();
  }

  return (
    <EditPageClient initialAuthenticated={authenticated} post={post} />
  );
}
