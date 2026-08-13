import { LegalLayout } from "@/components/legal-layout";
import { PrivacyPolicyContent } from "@/components/privacy-policy-content";
import { siteConfig } from "@/lib/site-config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Chính sách bảo mật",
  description: `Chính sách bảo mật dữ liệu cá nhân của ${siteConfig.name} — website và ứng dụng di động ${siteConfig.brand}.`,
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Chính sách bảo mật / Privacy Policy">
      <PrivacyPolicyContent />
    </LegalLayout>
  );
}
