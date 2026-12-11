"use client";

import Image from "next/image";
import Link from "next/link";
import { CHRISTMAS_PACKAGE_INQUIRY_HREF } from "./christmas-package";
import { useChristmasPackageActive } from "./useChristmasPackageActive";

const inclusions = [
  "2 nights in 4-star Kigali",
  "4 nights in 5-star Doha",
  "Daily breakfast",
  "Airport transfers, tours & desert safari",
];

const ChristmasPackageCard = () => {
  const isActive = useChristmasPackageActive();

  if (!isActive) return null;

  return (
    <article className="mt-8 grid overflow-hidden rounded-[20px] bg-[#061947] text-white shadow-[0_12px_30px_0_#06194724] md:grid-cols-[minmax(0,1fr)_300px] md:items-center md:gap-8">
      <div className="px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <p className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 font-inter text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFE08A]">
          Christmas package · Kigali + Doha
        </p>

        <p className="mt-4 font-inter text-[13px] font-semibold text-white/75">
          21st–27th December 2026 · 6 nights / 7 days
        </p>

        <h3 className="mt-2 max-w-[650px] font-inter text-[27px] font-bold leading-[1.1] sm:text-[34px]">
          Christmas in <span className="text-[#FFD34D]">Kigali &amp; Doha</span>
        </h3>

        <p className="mt-3 max-w-[620px] font-inter text-[14px] leading-[1.6] text-white/85">
          Celebrate across two cities with hotel stays, breakfast, airport
          transfers, city tours, and a Doha desert experience.
        </p>

        <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-inter text-[28px] font-bold leading-none sm:text-[34px]">
            ₦1,500,000
          </span>
          <span className="font-inter text-[12px] font-medium text-white/75">
            per person sharing
          </span>
        </div>

        <ul className="mt-5 grid gap-x-5 gap-y-2 sm:grid-cols-2">
          {inclusions.map((inclusion) => (
            <li
              key={inclusion}
              className="flex items-start gap-2 font-inter text-[12px] leading-[1.45] text-white/90"
            >
              <span aria-hidden="true" className="mt-[1px] text-[#FFD34D]">
                ✦
              </span>
              <span>{inclusion}</span>
            </li>
          ))}
        </ul>

        <Link
          href={CHRISTMAS_PACKAGE_INQUIRY_HREF}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] bg-[#ED7911] px-5 font-inter text-[13px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#d96c0c]"
        >
          Enquire about this trip
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="mx-auto mb-6 w-full max-w-[260px] rounded-[14px] bg-white p-[6px] shadow-[0_12px_30px_0_#00000040] md:mx-0 md:mb-0 md:mr-7 md:justify-self-end">
        <Image
          src="/optimized/christmas-kigali-doha.webp"
          alt="WOW The World Logistics flyer for the Christmas in Kigali and Doha package"
          width={809}
          height={1080}
          sizes="(min-width: 768px) 260px, 80vw"
          className="h-auto w-full rounded-[9px]"
        />
      </div>
    </article>
  );
};

export default ChristmasPackageCard;
