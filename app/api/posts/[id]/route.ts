import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE, isAuthenticatedValue } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase";
import { getImagePathFromUrl } from "@/lib/storage";
import { slugify, syncDescription, formatDbError } from "@/lib/utils";
import { parseImageShape } from "@/lib/imageShape";

type RouteContext = {
  params: Promise<{ id: string }>;
};

async function requireAuth() {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(AUTH_COOKIE);
  return isAuthenticatedValue(authCookie?.value);
}

async function removeStoredImage(
  supabase: ReturnType<typeof createSupabaseAdmin>,
  imageUrl: string,
) {
  const imagePath = getImagePathFromUrl(imageUrl);
  if (imagePath) {
    await supabase.storage.from("note-images").remove([imagePath]);
  }
}

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const supabase = createSupabaseAdmin();

  const { data: currentPost, error: fetchError } = await supabase
    .from("posts")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 500 });
  }

  if (!currentPost) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const formData = await request.formData();
  const title = formData.get("title")?.toString().trim();
  const content = formData.get("content")?.toString().trim();
  const image = formData.get("image");
  const removeImage = formData.get("removeImage") === "true";
  const imageShape = parseImageShape(formData.get("imageShape")?.toString());

  if (!title || !content) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  let imageUrl = currentPost.image_url;

  if (image instanceof File && image.size > 0) {
    const extension = image.name.split(".").pop() || "jpg";
    const fileName = `${Date.now()}-${slugify(title)}.${extension}`;

    const { error: uploadError } = await supabase.storage
      .from("note-images")
      .upload(fileName, image, { contentType: image.type, upsert: false });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    const { data: publicUrlData } = supabase.storage
      .from("note-images")
      .getPublicUrl(fileName);

    if (currentPost.image_url) {
      await removeStoredImage(supabase, currentPost.image_url);
    }
    imageUrl = publicUrlData.publicUrl;
  } else if (removeImage) {
    if (currentPost.image_url) {
      await removeStoredImage(supabase, currentPost.image_url);
    }
    imageUrl = "";
  }

  let slug = slugify(title);
  const { data: existing } = await supabase
    .from("posts")
    .select("id")
    .eq("slug", slug)
    .neq("id", id)
    .maybeSingle();

  if (existing) {
    slug = `${slug}-${Date.now()}`;
  }

  const { data, error } = await supabase
    .from("posts")
    .update({
      slug,
      title,
      description: syncDescription(content),
      content,
      image_url: imageUrl,
      image_shape: imageShape,
    })
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: formatDbError(error.message) }, { status: 500 });
  }

  return NextResponse.json({ post: data });
}

export async function DELETE(_: Request, context: RouteContext) {
  if (!(await requireAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const supabase = createSupabaseAdmin();

  const { data: post, error: fetchError } = await supabase
    .from("posts")
    .select("image_url")
    .eq("id", id)
    .maybeSingle();

  if (fetchError) {
    return NextResponse.json({ error: fetchError.message }, { status: 500 });
  }

  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  if (post?.image_url) {
    await removeStoredImage(supabase, post.image_url);
  }

  return NextResponse.json({ success: true });
}
