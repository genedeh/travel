"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { CHRISTMAS_PACKAGE_INQUIRY_HREF } from "./christmas-package";
import { useChristmasPackageActive } from "./useChristmasPackageActive";

const ChristmasPackageLauncher = () => {
  const pathname = usePathname();
  const isActive = useChristmasPackageActive();
  const [openedPath, setOpenedPath] = useState<string | null>(null);
  const isOpen = openedPath === pathname;

  if (!isActive || pathname === "/" || pathname.startsWith("/contact")) {
    return null;
  }

  return (
    <div
      className="fixed right-4 z-40 sm:right-6"
      style={{ bottom: "calc(1rem + env(safe-area-inset-bottom))" }}
    >
      {isOpen && (
        <section
          id="christmas-package-panel"
          role="dialog"
          aria-labelledby="christmas-package-panel-title"
          className="fixed inset-x-3 bottom-20 z-40 mx-auto max-w-[380px] overflow-hidden rounded-[16px] bg-white text-black shadow-[0_18px_48px_0_#06194740] sm:absolute sm:inset-x-auto sm:bottom-full sm:right-0 sm:mb-3 sm:w-[360px] sm:max-w-[calc(100vw-2rem)]"
        >
          <div className="flex items-start justify-between gap-3 bg-[#061947] px-4 py-3 text-white">
            <div>
              <p className="font-inter text-[10px] font-semibold uppercase tracking-[0.12em] text-[#FFE08A]">
                Festive escape
              </p>
              <h2 id="christmas-package-panel-title" className="mt-1 font-inter text-[15px] font-semibold leading-tight">
                Christmas in Kigali &amp; Doha
              </h2>
            </div>
            <button
              type="button"
              aria-label="Minimize Christmas package details"
              onClick={() => setOpenedPath(null)}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-[20px] leading-none text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-[78px_minmax(0,1fr)] gap-3 p-4">
            <div className="overflow-hidden rounded-[7px] bg-[#E0EEFF]">
              <Image
                src="/optimized/christmas-kigali-doha.webp"
                alt=""
                width={809}
                height={1080}
                sizes="78px"
                className="h-[104px] w-full object-cover object-top"
              />
            </div>
            <div className="min-w-0">
              <p className="font-inter text-[11px] font-medium text-[#0363F1]">
                21st–27th December 2026
              </p>
              <p className="mt-1 font-inter text-[18px] font-bold leading-tight text-[#061947]">
                ₦1,500,000
              </p>
              <p className="mt-1 font-inter text-[11px] text-black/65">
                per person sharing · Kigali + Doha
              </p>
              <p className="mt-2 font-inter text-[11px] leading-[1.4] text-black/70">
                6 nights, hotels, breakfast, transfers and tours.
              </p>
            </div>
          </div>

          <div className="px-4 pb-4">
            <Link
              href={CHRISTMAS_PACKAGE_INQUIRY_HREF}
              className="flex min-h-[42px] items-center justify-center gap-2 rounded-[6px] bg-[#ED7911] px-4 font-inter text-[12px] font-semibold text-white transition hover:bg-[#d96c0c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED7911]"
            >
              Enquire about this trip
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      )}

      <button
        type="button"
        aria-label={
          isOpen
            ? "Close Christmas package details"
            : "Open Christmas in Kigali and Doha package details"
        }
        aria-expanded={isOpen}
        aria-controls={isOpen ? "christmas-package-panel" : undefined}
        onClick={() => setOpenedPath(isOpen ? null : pathname)}
        className="flex min-h-[48px] items-center gap-2 rounded-full bg-[#061947] px-4 font-inter text-[12px] font-semibold text-white shadow-[0_8px_24px_0_#06194740] ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-[#0B2B57] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0363F1]"
      >
        <span aria-hidden="true" className="text-[17px]">
          🎄
        </span>
        Christmas package
      </button>
    </div>
  );
};

export default ChristmasPackageLauncher;
