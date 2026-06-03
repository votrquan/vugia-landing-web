import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { brandAssets } from "@/lib/images";

type LogoProps = {
  className?: string;
  /** Footer nền tối — logo trong khung trắng */
  variant?: "header" | "footer";
  showText?: boolean;
};

export function Logo({
  className = "",
  variant = "header",
  showText = true,
}: LogoProps) {
  const onDark = variant === "footer";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`relative shrink-0 ${
          onDark
            ? "h-12 w-12 rounded-xl bg-white p-1.5 shadow-sm"
            : "h-11 w-11"
        }`}
      >
        <Image
          src={brandAssets.logo}
          alt={`${siteConfig.name} logo`}
          fill
          className="object-contain"
          sizes="48px"
          priority={variant === "header"}
        />
      </div>
      {showText && (
        <div className="leading-tight">
          <p
            className={`text-sm font-semibold ${
              onDark ? "text-white" : "text-slate-900"
            }`}
          >
            {siteConfig.name}
          </p>
          <p
            className={`text-xs ${onDark ? "text-slate-400" : "text-slate-500"}`}
          >
            {siteConfig.brand}
          </p>
        </div>
      )}
    </div>
  );
}
