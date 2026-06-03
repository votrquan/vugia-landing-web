"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { brandAssets, stockImages } from "@/lib/images";

type PromoBannerProps = {
  reverse?: boolean;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  carImage?: boolean;
  badge?: string;
};

export function PromoBanner({
  reverse = false,
  title,
  subtitle,
  cta,
  href,
  image,
  carImage = false,
  badge,
}: PromoBannerProps) {
  return (
    <ScrollReveal className="py-6 md:py-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div
          className={`group relative overflow-hidden rounded-3xl bg-slate-900 shadow-2xl ${
            reverse ? "md:flex-row-reverse" : ""
          } flex flex-col md:flex-row`}
        >
          <div className="relative min-h-[220px] flex-1 md:min-h-[320px]">
            <Image
              src={image}
              alt=""
              fill
              className={`transition duration-700 group-hover:scale-105 ${
                carImage
                  ? "object-contain bg-black object-center p-6"
                  : "object-cover"
              }`}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent md:bg-gradient-to-r md:from-transparent md:to-slate-900/80" />
          </div>
          <div className="relative z-10 flex flex-1 flex-col justify-center p-8 md:p-12">
            {badge && (
              <span className="mb-3 w-fit rounded-full bg-[#FF6B00] px-3 py-1 text-xs font-bold text-white">
                {badge}
              </span>
            )}
            <h3 className="text-2xl font-bold text-white md:text-3xl">{title}</h3>
            <p className="mt-3 max-w-md text-slate-300 leading-relaxed">
              {subtitle}
            </p>
            <Link
              href={href}
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-orange-50"
            >
              {cta}
              <ArrowRight className="h-4 w-4 text-[#FF6B00]" />
            </Link>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export function PromoBannerGroup() {
  return (
    <>
      <PromoBanner
        badge="Nổi bật"
        title="Trải nghiệm xe điện Vũ Gia"
        subtitle="Xe VinFast thương hiệu cam — an toàn, hiện đại, phù hợp bao xe riêng tư tại miền Trung."
        cta="Tìm hiểu bao xe"
        href="#dich-vu"
        image={brandAssets.car}
        carImage
      />
      <PromoBanner
        reverse
        title="Đặt vugiataxi ngay qua Website"
        subtitle="Giống trải nghiệm Green SM: đặt online, tổng đài gọi tư vấn, theo dõi trên app và hệ thống quản lý."
        cta="Đặt xe trên web"
        href="#dat-xe"
        image={stockImages.promoDriver}
      />
    </>
  );
}
