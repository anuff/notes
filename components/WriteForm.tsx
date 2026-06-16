"use client";

import Link from "next/link";
import { useState } from "react";
import ImageUpload from "@/components/ImageUpload";
import type { Post } from "@/lib/types";
import type { ImageShape } from "@/lib/imageShape";
import { parseImageShape } from "@/lib/imageShape";
import { formatDate } from "@/lib/utils";

type WriteFormProps = {
  initialPosts: Post[];
};

export default function WriteForm({ initialPosts }: WriteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [imageShape, setImageShape] = useState<ImageShape>("square");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [posts, setPosts] = useState(initialPosts);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) {
      formData.append("image", image);
    }
    formData.append("imageShape", imageShape);

    const response = await fetch("/api/posts", {
      method: "POST",
      body: formData,
    });

    setLoading(false);

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setError(data.error ?? "Failed to publish note.");
      return;
    }

    const data = await response.json();

    setTitle("");
    setContent("");
    setImage(null);
    setImageShape("square");
    setPreviewUrl(null);
    setSuccess("Note published.");

    if (!data.post) {
      setError("Post created but response was incomplete. Please refresh.");
      return;
    }

    setPosts((current) => [data.post, ...current].filter(Boolean));
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12">
      <h1 className="mb-6 text-xl font-bold sm:mb-8 sm:text-2xl">New note</h1>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium">
            Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-neutral-300 px-3 py-2 outline-none focus:border-black"
            required
          />
        </div>
        <div>
          <label htmlFor="content" className="mb-1 block text-sm font-medium">
            Content
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={10}
            className="w-full border border-neutral-300 px-3 py-2 outline-none focus:border-black"
            required
          />
        </div>
        <ImageUpload
          previewUrl={previewUrl}
          shape={imageShape}
          onChange={(file) => {
            setImage(file);
            setPreviewUrl(file ? URL.createObjectURL(file) : null);
          }}
          onShapeChange={setImageShape}
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-green-700">{success}</p>}
        <button
          type="submit"
          disabled={loading}
          className="bg-black px-6 py-2 text-white disabled:opacity-50"
        >
          {loading ? "Publishing..." : "Publish"}
        </button>
      </form>

      <section className="mt-14">
        <h2 className="mb-4 text-xl font-bold sm:mb-5 sm:text-2xl">Manage published notes</h2>

        {posts.length === 0 ? (
          <p className="text-neutral-600">No published notes yet.</p>
        ) : (
          <div className="space-y-4">
            {posts.filter(Boolean).map((post) => (
              <article key={post.id} className="border border-neutral-300 p-4">
                <h3 className="text-lg font-semibold">{post.title}</h3>
                <p className="mt-1 text-sm text-neutral-600">
                  {formatDate(post.created_at)}
                </p>
                <p className="mt-2 line-clamp-3 text-sm text-neutral-700">
                  {post.content}
                </p>
                <div className="mt-4">
                  <Link
                    href={`/write/edit/${post.id}`}
                    className="inline-block border border-neutral-400 px-4 py-2 text-sm"
                  >
                    Edit
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
