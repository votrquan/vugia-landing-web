import Link from "next/link";
import { Logo } from "@/components/logo";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-3 md:px-6">
        <div>
          <Logo variant="footer" />
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
            Dịch vụ
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="#dich-vu" className="hover:text-[#FF6B00]">
                Ghép chuyến
              </Link>
            </li>
            <li>
              <Link href="#dich-vu" className="hover:text-[#FF6B00]">
                Bao xe VinFast VF6
              </Link>
            </li>
            <li>
              <Link href="#dat-xe" className="hover:text-[#FF6B00]">
                Thuê xe máy tự lái
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">
            Pháp lý & Liên hệ
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/lien-he" className="hover:text-[#FF6B00]">
                Liên hệ
              </Link>
            </li>
            <li>
              <Link
                href="/chinh-sach-bao-mat"
                className="hover:text-[#FF6B00]"
              >
                Chính sách bảo mật
              </Link>
            </li>
            <li>
              <Link href="/dieu-khoan" className="hover:text-[#FF6B00]">
                Điều khoản sử dụng
              </Link>
            </li>
            <li>
              <a
                href={`tel:${siteConfig.hotlineTel}`}
                className="hover:text-[#FF6B00]"
              >
                Hotline: {siteConfig.hotline}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="hover:text-[#FF6B00]"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-center text-xs text-slate-500 md:flex-row md:justify-between md:text-left md:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.companyLegalName}. Bảo lưu
            mọi quyền.
          </p>
          <p>
            {siteConfig.brand} Phiên bản {siteConfig.appVersion} · Website
            chính thức doanh nghiệp
          </p>
        </div>
      </div>
    </footer>
  );
}
