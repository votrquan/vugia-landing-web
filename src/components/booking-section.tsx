"use client";

import Image from "next/image";
import { BookingForm } from "@/components/booking-form";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Headphones } from "lucide-react";
import { stockImages } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

export function BookingSection() {
  return (
    <section id="dat-xe" className="relative scroll-mt-24 overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0">
        <Image
          src={stockImages.heroCity}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-slate-900/88" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <ScrollReveal direction="left">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold text-orange-200">
              <Headphones className="h-3.5 w-3.5" />
              Tổng đài tư vấn
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Đặt xe & Thuê xe trên web
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Nhập số điện thoại — yêu cầu hiển thị trên Vũ Gia Admin để nhân
              viên gọi tư vấn ngay.
            </p>
            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-sm text-slate-400">Hotline</p>
              <a
                href={`tel:${siteConfig.hotlineTel}`}
                className="mt-1 block text-2xl font-bold text-[#FF6B00]"
              >
                {siteConfig.hotline}
              </a>
              <p className="mt-4 text-sm text-slate-400">Email</p>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-white hover:text-[#FF6B00]"
              >
                {siteConfig.email}
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={120}>
            <BookingForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
