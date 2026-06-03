"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Bike, Car, Users } from "lucide-react";
import { ScrollReveal, StaggerReveal } from "@/components/scroll-reveal";
import { stockImages } from "@/lib/images";
import { siteConfig } from "@/lib/site-config";

const iconMap = {
  users: Users,
  car: Car,
  bike: Bike,
};

const serviceImages: Record<string, string> = {
  "ghep-chuyen": stockImages.serviceCarpool,
  "bao-xe-4": stockImages.serviceCar,
  "bao-xe-7": stockImages.serviceVan,
  "thue-xe-may": stockImages.serviceBike,
};

export function ServicesSection() {
  return (
    <section id="dich-vu" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal className="text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-[#FF6B00]">
            Khám phá
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Hệ sinh thái dịch vụ 5 sao
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Trải nghiệm ngay những chuyến xe xanh, không khói bụi — đặt online
            hoặc qua app {siteConfig.brand}.
          </p>
        </ScrollReveal>

        <StaggerReveal className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Car;
            const img = serviceImages[service.id];

            return (
              <article
                key={service.id}
                className="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-44 overflow-hidden">
                  <Image
                    src={img}
                    alt={service.title}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-110"
                    sizes="300px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                  <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FF6B00] text-white shadow-lg">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">{service.subtitle}</p>
                  <Link
                    href="#dat-xe"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#FF6B00] transition group-hover:gap-2"
                  >
                    Xem chi tiết
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </StaggerReveal>
      </div>
    </section>
  );
}
