export type ImageShape = "square" | "rectangle" | "circle";

export const IMAGE_SHAPES: { value: ImageShape; label: string }[] = [
  { value: "square", label: "Square" },
  { value: "rectangle", label: "Rectangle" },
  { value: "circle", label: "Circle" },
];

export function parseImageShape(value: string | null | undefined): ImageShape {
  if (value === "rectangle" || value === "circle") return value;
  return "square";
}

export function getCardImageClasses(shape: ImageShape): string {
  const base = "relative shrink-0 overflow-hidden bg-neutral-200";
  switch (shape) {
    case "rectangle":
      return `${base} h-28 w-40 sm:h-40 sm:w-56 md:h-52 md:w-72`;
    case "circle":
      return `${base} h-28 w-28 rounded-full sm:h-40 sm:w-40 md:h-52 md:w-52`;
    default:
      return `${base} h-28 w-28 sm:h-40 sm:w-40 md:h-52 md:w-52`;
  }
}

export function getUploadPreviewClasses(shape: ImageShape): string {
  const base = "relative overflow-hidden border border-neutral-300 bg-neutral-100";
  switch (shape) {
    case "rectangle":
      return `${base} h-36 w-full max-w-md sm:h-48`;
    case "circle":
      return `${base} mx-auto h-36 w-36 rounded-full sm:h-48 sm:w-48`;
    default:
      return `${base} h-36 w-36 max-w-full sm:h-48 sm:w-48 sm:max-w-md`;
  }
}
