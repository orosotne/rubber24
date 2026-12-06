import Image from "next/image";
import Link from "next/link";

export function ProjectFundingBanner() {
  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="container-custom">
        <Link
          href="/projekty#projektovy-plagat"
          className="mx-auto flex w-full max-w-[42rem] flex-col items-center gap-1 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <Image
            src="/projekty/logopas.png"
            alt="Spolufinancovaný Európskou úniou, Program Slovensko, Ministerstvo hospodárstva Slovenskej republiky"
            width={6212}
            height={600}
            sizes="(min-width: 720px) 672px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            loading="eager"
            fetchPriority="high"
            className="h-auto w-full"
          />
          <span className="text-xs font-semibold text-slate-700 underline underline-offset-2">
            Zobraziť projektový plagát
          </span>
        </Link>
      </div>
    </div>
  );
}
