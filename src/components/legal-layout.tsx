import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-16 md:px-6">
        <Link
          href="/"
          className="text-sm font-medium text-[#FF6B00] hover:underline"
        >
          ← Trang chủ
        </Link>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">{title}</h1>
        <div className="prose prose-slate mt-8 max-w-none text-slate-600 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
