"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { brandAssets, stockImages, vugiaPictures } from "@/lib/images";

type Slide = {
  src: string;
  alt: string;
  title: string;
  highlight: string;
  subtitle: string;
  cta: string;
  carSlide?: boolean;
};

const SLIDE_MS = 5500;

const slides: Slide[] = [
  {
    src: stockImages.heroElectric,
    alt: "Xe điện hiện đại",
    title: "Di chuyển xanh cùng",
    highlight: siteConfig.brand,
    subtitle:
      "Không khói bụi, không tiếng ồn — trải nghiệm 5 sao trên tuyến Đà Nẵng – Tam Kỳ.",
    cta: "Trải nghiệm ngay",
  },
  {
    src: vugiaPictures.fleetParking,
    alt: "Đội xe điện Vũ Gia Taxi",
    title: "Đội xe",
    highlight: "Vũ Gia",
    subtitle: "Xe điện VinFast, thương hiệu cam trên từng chuyến — bao xe cao cấp, lịch minh bạch.",
    cta: "Đặt bao xe",
  },
  {
    src: stockImages.heroRoad,
    alt: "Hành trình liên tỉnh",
    title: "Đặt xe qua Website",
    highlight: "nhanh gọn",
    subtitle:
      "Nhập số điện thoại — tổng đài tư vấn ngay, đồng bộ hệ thống quản lý.",
    cta: "Đặt xe ngay",
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [activeKen, setActiveKen] = useState(true);

  const next = useCallback(
    () => setIndex((i) => (i + 1) % slides.length),
    [],
  );
  const prev = useCallback(
    () => setIndex((i) => (i - 1 + slides.length) % slides.length),
    [],
  );

  useEffect(() => {
    const timer = setInterval(next, SLIDE_MS);
    return () => clearInterval(timer);
  }, [next]);

  useEffect(() => {
    setActiveKen(false);
    const t = requestAnimationFrame(() => setActiveKen(true));
    return () => cancelAnimationFrame(t);
  }, [index]);

  const slide = slides[index];

  return (
    <section className="relative h-[min(92vh,820px)] min-h-[520px] w-full overflow-hidden bg-slate-900">
      {slides.map((s, i) => (
        <div
          key={s.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            priority={i === 0}
            className={`object-cover ${
              i === index && activeKen ? "hero-ken-burns" : ""
            } ${s.carSlide ? "object-contain bg-black object-center p-4 md:p-8" : ""}`}
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/50 to-slate-900/20" />
        </div>
      ))}

      <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-center px-4 py-24 md:px-6">
        <div key={index} className="max-w-2xl transition-opacity duration-700">
          <div className="mb-4 flex items-center gap-3">
            <div className="relative h-12 w-12 shrink-0 rounded-xl bg-white p-1.5 shadow-lg">
              <Image
                src={brandAssets.logo}
                alt=""
                fill
                className="object-contain"
                sizes="48px"
              />
            </div>
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-300">
              {siteConfig.name}
            </p>
          </div>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-white md:text-6xl">
            {slide.title}{" "}
            <span className="text-[#FF6B00]">{slide.highlight}</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-200">{slide.subtitle}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#dat-xe"
              className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-orange-900/30 transition hover:scale-105 hover:bg-[#e85f00]"
            >
              {slide.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#dich-vu"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              Khám phá dịch vụ
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-10 bg-[#FF6B00]" : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={prev}
        className="absolute left-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/15 p-3 text-white backdrop-blur-md transition hover:bg-white/25 md:block"
        aria-label="Trước"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/15 p-3 text-white backdrop-blur-md transition hover:bg-white/25 md:block"
        aria-label="Sau"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </section>
  );
}
