"use client";

import ImageUpload from "@/components/ImageUpload";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Post } from "@/lib/types";
import { parseImageShape, type ImageShape } from "@/lib/imageShape";

type EditPostFormProps = {
  post: Post;
};

export default function EditPostForm({ post }: EditPostFormProps) {
  const router = useRouter();
  const [title, setTitle] = useState(post.title);
  const [content, setContent] = useState(post.content);
  const [newImage, setNewImage] = useState<File | null>(null);
  const [imageShape, setImageShape] = useState<ImageShape>(
    parseImageShape(post.image_shape),
  );
  const [imageRemoved, setImageRemoved] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(post.image_url || "");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  function handleImageChange(file: File | null) {
    setNewImage(file);
    setImageRemoved(false);
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    } else if (!imageRemoved) {
      setPreviewUrl(post.image_url);
    }
  }

  function handleRemoveImage() {
    setImageRemoved(true);
    setNewImage(null);
    setPreviewUrl("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (newImage) {
      formData.append("image", newImage);
    }
    if (imageRemoved) {
      formData.append("removeImage", "true");
    }
    formData.append("imageShape", imageShape);

    const response = await fetch(`/api/posts/${post.id}`, {
      method: "PATCH",
      body: formData,
    });

    setLoading(false);

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setError(data.error ?? "Failed to update note.");
      return;
    }

    const data = await response.json();
    router.push(`/notes/${data.post.slug}`);
    router.refresh();
  }

  async function handleDeletePost() {
    const confirmed = window.confirm("Delete this note permanently?");
    if (!confirmed) return;

    setDeleting(true);
    setError("");

    const response = await fetch(`/api/posts/${post.id}`, {
      method: "DELETE",
    });

    setDeleting(false);

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      setError(data.error ?? "Failed to delete note.");
      return;
    }

    router.push("/write");
    router.refresh();
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12">
      <Link href="/write" className="mb-4 inline-block text-sm text-neutral-600 underline sm:mb-6">
        Back to write
      </Link>
      <h1 className="mb-6 text-xl font-bold sm:mb-8 sm:text-2xl">Edit note</h1>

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
          previewUrl={previewUrl || null}
          shape={imageShape}
          onChange={handleImageChange}
          onShapeChange={setImageShape}
          onRemove={previewUrl ? handleRemoveImage : undefined}
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={loading || deleting}
            className="bg-black px-6 py-2 text-white disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save changes"}
          </button>
          <button
            type="button"
            onClick={handleDeletePost}
            disabled={loading || deleting}
            className="bg-red-700 px-6 py-2 text-white disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete note"}
          </button>
        </div>
      </form>
    </div>
  );
}
