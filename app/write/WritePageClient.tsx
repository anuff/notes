"use client";

import { useState } from "react";
import PasswordGate from "@/components/PasswordGate";
import WriteForm from "@/components/WriteForm";
import type { Post } from "@/lib/types";

type WritePageClientProps = {
  initialAuthenticated: boolean;
  initialPosts: Post[];
};

export default function WritePageClient({
  initialAuthenticated,
  initialPosts,
}: WritePageClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);

  if (!authenticated) {
    return <PasswordGate onSuccess={() => setAuthenticated(true)} />;
  }

  return <WriteForm initialPosts={initialPosts} />;
}
