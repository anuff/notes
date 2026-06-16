export function getImagePathFromUrl(imageUrl: string): string | null {
  const marker = "/storage/v1/object/public/note-images/";
  return imageUrl.includes(marker) ? imageUrl.split(marker)[1] : null;
}
