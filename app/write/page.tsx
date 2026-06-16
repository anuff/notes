import { isAuthenticated } from "@/lib/auth";
import { getAllPosts } from "@/lib/posts";
import WritePageClient from "./WritePageClient";

export default async function WritePage() {
  const authenticated = await isAuthenticated();
  const posts = authenticated ? await getAllPosts() : [];

  return (
    <WritePageClient initialAuthenticated={authenticated} initialPosts={posts} />
  );
}
