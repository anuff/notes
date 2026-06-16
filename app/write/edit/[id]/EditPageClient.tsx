"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import PasswordGate from "@/components/PasswordGate";
import EditPostForm from "@/components/EditPostForm";
import type { Post } from "@/lib/types";

type EditPageClientProps = {
  initialAuthenticated: boolean;
  post: Post | null;
};

export default function EditPageClient({
  initialAuthenticated,
  post,
}: EditPageClientProps) {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);

  if (!authenticated) {
    return (
      <PasswordGate
        onSuccess={() => {
          setAuthenticated(true);
          router.refresh();
        }}
      />
    );
  }

  if (!post) {
    return <p className="px-4 py-8 text-neutral-600 sm:px-6 sm:py-12 md:px-8">Loading note...</p>;
  }

  return <EditPostForm post={post} />;
}
