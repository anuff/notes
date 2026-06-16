import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { AUTH_COOKIE, isAuthenticatedValue } from "@/lib/auth";
import { createSupabaseAdmin } from "@/lib/supabase";
import { slugify, syncDescription, formatDbError } from "@/lib/utils";
import { parseImageShape } from "@/lib/imageShape";

export async function POST(request: Request) {
  const cookieStore = await cookies();
  const authCookie = cookieStore.get(AUTH_COOKIE);

  if (!isAuthenticatedValue(authCookie?.value)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const title = formData.get("title")?.toString().trim();
  const content = formData.get("content")?.toString().trim();
  const image = formData.get("image");
  const imageShape = parseImageShape(formData.get("imageShape")?.toString());

  if (!title || !content) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const supabase = createSupabaseAdmin();
  let imageUrl = "";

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

    imageUrl = publicUrlData.publicUrl;
  }

  let slug = slugify(title);
  const { data: existing } = await supabase
    .from("posts")
    .select("slug")
    .eq("slug", slug)
    .maybeSingle();

  if (existing) {
    slug = `${slug}-${Date.now()}`;
  }

  const { data, error } = await supabase
    .from("posts")
    .insert({
      slug,
      title,
      description: syncDescription(content),
      content,
      image_url: imageUrl,
      image_shape: imageShape,
    })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: formatDbError(error.message) }, { status: 500 });
  }

  return NextResponse.json({ slug: data.slug, post: data });
}
