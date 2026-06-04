"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

function ZaloIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="24" cy="24" r="24" fill="#0068FF" />
      <path
        d="M12 16h24v2.5H12V16zm0 6h18v2.5H12V22zm0 6h14v2.5H12V28z"
        fill="white"
        opacity="0.9"
      />
      <text
        x="24"
        y="21"
        textAnchor="middle"
        fill="white"
        fontSize="9"
        fontWeight="700"
        fontFamily="system-ui,sans-serif"
      >
        Zalo
      </text>
    </svg>
  );
}

export function OnlineSupport() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    function onClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="fixed bottom-5 right-5 z-[100] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      {open && (
        <div
          className="support-panel w-[min(100vw-2.5rem,300px)] overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
          role="dialog"
          aria-label="Hỗ trợ trực tuyến"
        >
          <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3.5">
            <h2 className="text-[15px] font-bold text-neutral-900">
              Hỗ trợ trực tuyến
            </h2>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
              aria-label="Đóng"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-3 p-3">
            <a
              href={`tel:${siteConfig.hotlineTel}`}
              className="flex items-center gap-3 rounded-lg border border-neutral-200 p-3.5 transition hover:border-neutral-900 hover:bg-neutral-50"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[15px] font-bold text-neutral-900">
                  {siteConfig.hotlineDisplay}
                </span>
                <span className="mt-0.5 block text-xs text-neutral-500">
                  {siteConfig.hotlineHours}
                </span>
              </span>
            </a>

            <a
              href={siteConfig.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-neutral-200 p-3.5 transition hover:border-[#0068FF] hover:bg-blue-50/50"
            >
              <ZaloIcon className="h-11 w-11 shrink-0" />
              <span>
                <span className="block text-[15px] font-bold text-neutral-900">
                  Chat Zalo
                </span>
                <span className="mt-0.5 block text-xs text-neutral-500">
                  {siteConfig.zaloHours}
                </span>
              </span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-neutral-900 text-white shadow-[0_4px_20px_rgba(0,0,0,0.25)] transition hover:scale-105 hover:bg-neutral-800 ${
          open ? "ring-2 ring-neutral-300" : ""
        }`}
        aria-label={open ? "Đóng hỗ trợ" : "Mở hỗ trợ trực tuyến"}
        aria-expanded={open}
      >
        {open ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageCircle className="h-7 w-7" strokeWidth={1.75} />
        )}
      </button>
    </div>
  );
}
