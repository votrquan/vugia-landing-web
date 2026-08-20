"use client";

import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";
import { localImages, stockImages } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

export function AppPreview() {
  return (
    <section className="overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <div className="relative overflow-hidden rounded-3xl">
              <Image
                src={stockImages.promoFleet}
                alt="Đội xe Vũ Gia"
                width={600}
                height={400}
                className="h-56 w-full object-cover md:h-72"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-semibold text-orange-300">
                  Quản lý chuyến
                </p>
                <p className="text-xl font-bold">Vũ Gia Admin · Realtime</p>
              </div>
            </div>
            <h2 className="mt-8 text-3xl font-bold text-slate-900">
              Trải nghiệm trên ứng dụng
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Theo dõi chuyến, lịch sử hoạt động và tài khoản — đồng bộ với tổng
              đài và phần mềm điều hành.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              <li className="flex gap-2">
                <span className="font-bold text-[#FF6B00]">•</span>
                Ghép chuyến, bao xe, thuê xe máy
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-[#FF6B00]">•</span>
                Thông báo trạng thái chuyến
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-[#FF6B00]">•</span>
                Hotline {siteConfig.hotlineDisplay}
              </li>
            </ul>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={150}>
            <div className="flex justify-center gap-4 md:justify-end">
              <div className="animate-float-soft w-44 overflow-hidden rounded-[2rem] border-4 border-slate-900 shadow-2xl md:w-52">
                <Image
                  src={localImages.appHome}
                  alt="Ứng dụng vugiataxi"
                  width={390}
                  height={844}
                  className="h-auto w-full"
                />
              </div>
              <div
                className="mt-12 w-44 overflow-hidden rounded-[2rem] border-4 border-slate-900 shadow-2xl md:w-52"
                style={{
                  animation: "float-soft 5s ease-in-out 1.2s infinite",
                }}
              >
                <Image
                  src={localImages.appMotorbike}
                  alt="Thuê xe máy"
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
