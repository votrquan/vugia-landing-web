"use client";

import Image from "next/image";
import { ScrollReveal, StaggerReveal } from "@/components/scroll-reveal";
import { stockImages } from "@/lib/images";
const milestones = [
  {
    value: "10K+",
    label: "Khách hàng phục vụ",
    image: stockImages.journey1,
  },
  {
    value: "61+",
    label: "Chuyến cố định mỗi ngày",
    image: stockImages.journey2,
  },
  {
    value: "100%",
    label: "Xe điện VinFast",
    image: stockImages.journey3,
  },
  {
    value: "24/7",
    label: "Tổng đài hỗ trợ",
    image: stockImages.journey4,
  },
];

export function JourneySection() {
  return (
    <section className="overflow-hidden bg-slate-50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
            Hành trình Vũ Gia
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Cảm ơn bạn đã đồng hành
            <br />
            <span className="text-slate-600">qua những dấu ấn</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Lan tỏa di chuyển xanh tại Đà Nẵng – Quảng Nam, minh bạch lịch chạy
            và dịch vụ 5 sao — lấy cảm hứng từ{" "}
            <a
              href="https://www.greensm.com/vn-vi"
              className="font-medium text-[#FF6B00] hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Green SM
            </a>
            .
          </p>
        </ScrollReveal>

        <StaggerReveal className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((item) => (
            <article
              key={item.label}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.label}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-110"
                  sizes="280px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" />
                <p className="absolute bottom-3 left-4 text-2xl font-bold text-white">
                  {item.value}
                </p>
              </div>
              <p className="p-4 text-sm font-medium text-slate-700">
                {item.label}
              </p>
            </article>
          ))}
        </StaggerReveal>

        <ScrollReveal delay={200} className="mt-12">
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              stockImages.journey1,
              stockImages.journey2,
              stockImages.journey3,
            ].map((src, i) => (
              <div
                key={i}
                className="relative h-32 overflow-hidden rounded-2xl sm:h-40"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-cover transition duration-700 hover:scale-105"
                  sizes="400px"
                />
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
