"use client";

import Image from "next/image";
import { useId } from "react";
import ImageShapePicker from "@/components/ImageShapePicker";
import {
  getUploadPreviewClasses,
  type ImageShape,
} from "@/lib/imageShape";

type ImageUploadProps = {
  previewUrl: string | null;
  shape: ImageShape;
  required?: boolean;
  onChange: (file: File | null) => void;
  onShapeChange: (shape: ImageShape) => void;
  onRemove?: () => void;
  label?: string;
};

export default function ImageUpload({
  previewUrl,
  shape,
  required = false,
  onChange,
  onShapeChange,
  onRemove,
  label = "Image (optional)",
}: ImageUploadProps) {
  const inputId = useId();

  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-medium">{label}</p>

        {previewUrl ? (
          <div className="space-y-3">
            <div className={getUploadPreviewClasses(shape)}>
              <Image
                src={previewUrl}
                alt="Selected image preview"
                fill
                className="object-cover"
                sizes="(max-width: 448px) 100vw, 448px"
                unoptimized={previewUrl.startsWith("blob:")}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <label
                htmlFor={inputId}
                className="border border-neutral-400 px-4 py-2 text-sm transition-colors hover:bg-neutral-50"
              >
                Change image
              </label>
              {onRemove && (
                <button
                  type="button"
                  onClick={onRemove}
                  className="border border-neutral-400 px-4 py-2 text-sm transition-colors hover:bg-neutral-50"
                >
                  Remove image
                </button>
              )}
            </div>
          </div>
        ) : (
          <label
            htmlFor={inputId}
            className="flex h-36 w-full max-w-md cursor-pointer flex-col items-center justify-center border-2 border-dashed border-neutral-400 bg-neutral-50 px-4 text-center transition-colors hover:border-black hover:bg-neutral-100 sm:h-44 sm:px-6"
          >
            <span className="text-base font-medium text-neutral-800">
              Click to add an image
            </span>
            <span className="mt-2 text-sm text-neutral-500">
              Optional — JPG, PNG, or WEBP
            </span>
          </label>
        )}

        <input
          id={inputId}
          type="file"
          accept="image/*"
          className="sr-only"
          required={required && !previewUrl}
          onChange={(e) => onChange(e.target.files?.[0] ?? null)}
        />
      </div>

      <ImageShapePicker value={shape} onChange={onShapeChange} />
    </div>
  );
}
