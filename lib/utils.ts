export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
}

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function syncDescription(content: string): string {
  return content.slice(0, 500);
}

export function formatDbError(message: string): string {
  if (message.includes("image_shape")) {
    return "Database update needed: open Supabase → SQL Editor, run: alter table posts add column if not exists image_shape text not null default 'square';";
  }
  return message;
}
