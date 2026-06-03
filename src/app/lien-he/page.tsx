import { LegalLayout } from "@/components/legal-layout";
import { siteConfig } from "@/lib/site-config";
import { Mail, MapPin, Phone } from "lucide-react";

export const metadata = {
  title: "Liên hệ",
};

export default function ContactPage() {
  return (
    <LegalLayout title="Liên hệ doanh nghiệp">
      <p>
        Thông tin chính thức của {siteConfig.companyLegalName} — dùng cho đăng
        ký website doanh nghiệp và hỗ trợ khách hàng.
      </p>

      <div className="not-prose mt-8 space-y-4">
        <div className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5">
          <Phone className="h-6 w-6 shrink-0 text-[#FF6B00]" />
          <div>
            <p className="font-semibold text-slate-900">Hotline</p>
            <a
              href={`tel:${siteConfig.hotlineTel}`}
              className="text-[#FF6B00] hover:underline"
            >
              {siteConfig.hotline}
            </a>
          </div>
        </div>
        <div className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5">
          <Mail className="h-6 w-6 shrink-0 text-[#FF6B00]" />
          <div>
            <p className="font-semibold text-slate-900">Email</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-slate-700 hover:text-[#FF6B00]"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
        <div className="flex gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-5">
          <MapPin className="h-6 w-6 shrink-0 text-[#FF6B00]" />
          <div>
            <p className="font-semibold text-slate-900">Khu vực hoạt động</p>
            <p className="text-slate-600">{siteConfig.address}</p>
          </div>
        </div>
      </div>
    </LegalLayout>
  );
}
