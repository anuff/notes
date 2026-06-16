"use client";

import { useEffect, useState } from "react";
import { NOTES_BLUE } from "@/lib/colors";

type CrayonLineProps = {
  className?: string;
};

const BLOTS = [
  {
    top: "15%",
    side: "left" as const,
    size: 42,
    offset: 18,
    rotate: -12,
    color: NOTES_BLUE,
    delay: "0s",
  },
  {
    top: "74%",
    side: "right" as const,
    size: 22,
    offset: 10,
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
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    // Start animation only after the component is mounted on the client.
    setAnimate(true);
  }, []);

  return (
    <div className={`relative h-full w-5 overflow-visible ${className}`}>
      {BLOTS.map((blot, i) => (
        <span
          key={i}
          aria-hidden
          className={`ink-blot pointer-events-none absolute ${
            animate ? "ink-blot-animate" : ""
          }`}
          style={{
            top: blot.top,
            ...(blot.side === "left" ? { left: -blot.offset } : { right: -blot.offset }),
            width: blot.size,
            height: blot.size,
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
