import { redirect } from "next/navigation";

/** Giữ URL tiếng Việt cũ → chuyển sang URL canonical cho App Store. */
export default function PrivacyPageRedirect() {
  redirect("/privacy-policy");
}
