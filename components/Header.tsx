import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-3 bg-white/95 backdrop-blur px-4 pt-2 pb-2 sm:gap-4 sm:px-6 sm:pt-3 sm:pb-3 md:px-8 md:pb-4">
      <Link
        href="/"
        className="inline-flex min-w-0 shrink items-center gap-1.5 transition-opacity hover:opacity-80 sm:gap-2"
      >
        <Image
          src="/images/logo.png"
          alt="Notes"
          width={96}
          height={32}
          className="block h-5 w-auto mix-blend-multiply sm:h-5 md:h-6"
          priority
        />
        <Image
          src="/images/from-s.png"
          alt=""
          width={120}
          height={32}
          aria-hidden
          className="block h-5 w-auto translate-y-1 mix-blend-multiply sm:h-5 sm:translate-y-1.5 md:h-6 md:translate-y-2"
          priority
        />
      </Link>
      <Image
        src="/images/run-away.png"
        alt=""
        width={300}
        height={120}
        aria-hidden
        className="h-12 w-auto shrink-0 mix-blend-multiply sm:h-14 md:h-16 lg:h-20"
      />
    </header>
  );
}
