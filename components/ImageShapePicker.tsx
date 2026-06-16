import { IMAGE_SHAPES, type ImageShape } from "@/lib/imageShape";

type ImageShapePickerProps = {
  value: ImageShape;
  onChange: (shape: ImageShape) => void;
};

export default function ImageShapePicker({
  value,
  onChange,
}: ImageShapePickerProps) {
  return (
    <div>
      <p className="mb-2 text-sm font-medium">Image shape</p>
      <div className="flex flex-wrap gap-2">
        {IMAGE_SHAPES.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`border px-4 py-2 text-sm transition-colors ${
              value === option.value
                ? "border-black bg-black text-white"
                : "border-neutral-400 hover:bg-neutral-50"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
