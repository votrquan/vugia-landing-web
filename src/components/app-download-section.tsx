"use client";

import Image from "next/image";
import Link from "next/link";
import { Smartphone } from "lucide-react";
import { ScrollReveal } from "@/components/scroll-reveal";
import { stockImages, localImages } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

export function AppDownloadSection() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0">
        <Image
          src={stockImages.appBg}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/95 to-orange-700/95" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-100">
              Tải ứng dụng
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">
              Trải nghiệm {siteConfig.brand}
              <br />
              thuận tiện hơn
            </h2>
            <p className="mt-4 text-orange-50 leading-relaxed">
              Đặt xe, thuê xe máy, theo dõi chuyến — thêm nhiều ưu đãi trên app.
              Liên kết cửa hàng sẽ được cập nhật sau.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <span className="inline-flex cursor-default items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white opacity-90">
                App Store — sắp ra mắt
              </span>
              <span className="inline-flex cursor-default items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white opacity-90">
                Google Play — sắp ra mắt
              </span>
            </div>

            <Link
              href="#dat-xe"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline"
            >
              <Smartphone className="h-4 w-4" />
              Hoặc đặt xe ngay trên website
            </Link>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={120}>
            <div className="flex justify-center gap-4">
              <div className="animate-float-soft w-40 overflow-hidden rounded-[2rem] border-4 border-white/30 shadow-2xl md:w-48">
                <Image
                  src={localImages.appHome}
                  alt="App vugiataxi"
                  width={390}
                  height={844}
                  className="h-auto w-full"
                />
              </div>
              <div
                className="mt-10 w-40 overflow-hidden rounded-[2rem] border-4 border-white/30 shadow-2xl md:w-48"
                style={{ animation: "float-soft 5s ease-in-out 1s infinite" }}
              >
                <Image
                  src={localImages.appLogin}
                  alt="Đăng nhập app"
                  width={390}
                  height={844}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
