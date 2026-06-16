import type { ImageShape } from "./imageShape";

export type { ImageShape };

export type Post = {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;
  image_url: string;
  image_shape: ImageShape;
  created_at: string;
};
