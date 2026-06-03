"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/scroll-reveal";
import { stockImages } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

const routeImages: Record<string, string> = {
  "dn-tk": stockImages.routeCoast,
  "tk-dn": stockImages.routeCity,
};

export function RoutesSection() {
  const featured = siteConfig.routes[0];

  return (
    <section id="tuyen-duong" className="bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
              Tuyến của bạn
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
              Tuyến đường nổi bật
            </h2>
            <p className="mt-2 max-w-lg text-slate-600">
              Giá minh bạch, ghế quản lý theo lịch chạy — đặt ngay trên web.
            </p>
          </div>
          <Link
            href="#dat-xe"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#FF6B00]"
          >
            Xem tất cả
            <ArrowRight className="h-4 w-4" />
          </Link>
        </ScrollReveal>

        <StaggerReveal className="mt-12 grid gap-8 md:grid-cols-2">
          {siteConfig.routes.map((route) => (
            <article
              key={route.id}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={routeImages[route.id]}
                  alt={`${route.from} ${route.to}`}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="600px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
                {route.id === featured.id && (
                  <span className="absolute left-5 top-5 inline-flex items-center gap-1 rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold text-white">
                    <Flame className="h-3 w-3" />
                    ĐANG HOT
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 p-6">
                <div>
                  <p className="text-xl font-bold text-slate-900">{route.from}</p>
                  <div className="my-2 flex items-center gap-2 text-slate-400">
                    <span className="h-px w-8 bg-slate-200" />
                    <ArrowRight className="h-4 w-4 text-[#FF6B00]" />
                  </div>
                  <p className="text-xl font-bold text-slate-900">{route.to}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-500">Chỉ từ</p>
                  <p className="text-2xl font-bold text-[#FF6B00]">
                    {route.priceFrom}
                  </p>
                  <Link
                    href="#dat-xe"
                    className="mt-3 inline-block rounded-full bg-[#FF6B00] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:scale-105 hover:bg-[#e85f00]"
                  >
                    Đặt ngay
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
