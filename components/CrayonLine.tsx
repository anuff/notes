"use client";

import { NOTES_BLUE } from "@/lib/colors";

type CrayonLineProps = {
  className?: string;
};

const BLOTS = [
  {
    id: "first",
    top: "15%",
    rotate: -12,
    color: NOTES_BLUE,
    delay: "0s",
  },
  {
    id: "second",
    top: "74%",
    rotate: 10,
    color: NOTES_BLUE,
    delay: "4s",
  },
];

const blotMask = {
  WebkitMaskImage: "url(/images/ink-blot.png)",
  WebkitMaskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskImage: "url(/images/ink-blot.png)",
  maskSize: "contain",
  maskRepeat: "no-repeat",
  maskPosition: "center",
} as const;

export default function CrayonLine({ className = "" }: CrayonLineProps) {
  return (
    <div className={`crayon-line relative h-full w-full overflow-visible ${className}`}>
      {BLOTS.map((blot) => (
        <span
          key={blot.id}
          aria-hidden
          className={`ink-blot ink-blot--${blot.id} pointer-events-none absolute`}
          style={{
            top: blot.top,
            backgroundColor: blot.color,
            animationDelay: blot.delay,
            ["--blot-rotate" as string]: `${blot.rotate}deg`,
            ...blotMask,
          }}
        />
      ))}
    </div>
  );
}
