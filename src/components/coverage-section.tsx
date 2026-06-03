"use client";

import Image from "next/image";
import { MapPin } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { stockImages } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

const areas = ["Đà Nẵng", "Tam Kỳ", "Quảng Nam", "Hội An", "Chu Lai"];

export function CoverageSection() {
  return (
    <section className="relative py-20">
      <div className="absolute inset-0">
        <Image
          src={stockImages.coverage}
          alt="Bản đồ khu vực"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/75" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal className="text-center text-white">
          <p className="text-sm font-bold uppercase tracking-widest text-orange-300">
            Chung tay vì tương lai xanh
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Có mặt tại khu vực miền Trung
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-slate-300">
            {siteConfig.address}
          </p>
        </ScrollReveal>

        <ScrollReveal delay={150} className="mt-10">
          <div className="flex flex-wrap justify-center gap-3">
            {areas.map((area) => (
              <span
                key={area}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-[#FF6B00]/90"
              >
                <MapPin className="h-4 w-4" />
                {area}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
