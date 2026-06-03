"use client";

import { useState } from "react";
import { Loader2, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import type { LeadType } from "@/lib/leads";

type BookingFormProps = {
  defaultType?: LeadType;
};

const datXeServices = [
  { value: "ghep-chuyen", label: "Ghép chuyến" },
  { value: "bao-xe-4", label: "Bao xe 4 chỗ (VF6)" },
  { value: "bao-xe-7", label: "Bao xe 7 chỗ" },
];

const thueXeServices = [
  { value: "xe-tay-ga", label: "Xe tay ga" },
  { value: "xe-so", label: "Xe số" },
  { value: "xe-dien", label: "Xe điện" },
];

export function BookingForm({ defaultType = "dat-xe" }: BookingFormProps) {
  const [type, setType] = useState<LeadType>(defaultType);
  const [serviceType, setServiceType] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [route, setRoute] = useState("dn-tk");
  const [departureAt, setDepartureAt] = useState("");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const services = type === "dat-xe" ? datXeServices : thueXeServices;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const selectedRoute = siteConfig.routes.find((r) => r.id === route);
    const routeLabel = selectedRoute
      ? `${selectedRoute.from} → ${selectedRoute.to}`
      : undefined;

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          serviceType: serviceType || services[0]?.value,
          fullName,
          phone,
          route: type === "dat-xe" ? routeLabel : undefined,
          departureAt: departureAt || undefined,
          note: note || undefined,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const errMsg =
          data.details?.fieldErrors?.phone?.[0] ||
          data.details?.fieldErrors?.fullName?.[0] ||
          data.error ||
          "Gửi yêu cầu thất bại";
        setMessage({ type: "error", text: errMsg });
        return;
      }

      setMessage({ type: "success", text: data.message });
      setFullName("");
      setPhone("");
      setNote("");
      setDepartureAt("");
      setServiceType("");
    } catch {
      setMessage({
        type: "error",
        text: "Lỗi kết nối. Vui lòng gọi hotline để được hỗ trợ.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/60 md:p-8">
      <div className="mb-6 flex rounded-2xl bg-slate-50 p-1">
        <button
          type="button"
          onClick={() => {
            setType("dat-xe");
            setServiceType("");
          }}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition ${
            type === "dat-xe"
              ? "bg-[#FF6B00] text-white shadow-md"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Đặt xe
        </button>
        <button
          type="button"
          onClick={() => {
            setType("thue-xe");
            setServiceType("");
          }}
          className={`flex-1 rounded-xl py-3 text-sm font-semibold transition ${
            type === "thue-xe"
              ? "bg-[#FF6B00] text-white shadow-md"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          Thuê xe
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Loại dịch vụ
          </label>
          <select
            required
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none ring-[#FF6B00] focus:ring-2"
          >
            <option value="">-- Chọn dịch vụ --</option>
            {services.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Họ và tên
          </label>
          <input
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nguyễn Văn A"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-[#FF6B00] focus:ring-2"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Số điện thoại
          </label>
          <div className="flex overflow-hidden rounded-xl border border-slate-200 focus-within:ring-2 focus-within:ring-[#FF6B00]">
            <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-600">
              +84
            </span>
            <input
              required
              type="tel"
              inputMode="numeric"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="02353567567"
              className="w-full px-4 py-3 text-sm outline-none"
            />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Nhân viên sẽ gọi tư vấn theo số này (hiển thị trên hệ thống quản
            lý).
          </p>
        </div>

        {type === "dat-xe" && (
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Tuyến đường
            </label>
            <select
              value={route}
              onChange={(e) => setRoute(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-[#FF6B00] focus:ring-2"
            >
              {siteConfig.routes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.from} → {r.to}
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            {type === "dat-xe" ? "Giờ khởi hành dự kiến" : "Ngày nhận xe"}
          </label>
          <input
            type={type === "dat-xe" ? "datetime-local" : "date"}
            value={departureAt}
            onChange={(e) => setDepartureAt(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-[#FF6B00] focus:ring-2"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-700">
            Ghi chú (tuỳ chọn)
          </label>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Địa chỉ đón, số ghế, yêu cầu đặc biệt..."
            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none ring-[#FF6B00] focus:ring-2"
          />
        </div>

        {message && (
          <p
            className={`rounded-xl px-4 py-3 text-sm ${
              message.type === "success"
                ? "bg-emerald-50 text-emerald-800"
                : "bg-red-50 text-red-800"
            }`}
            role="alert"
          >
            {message.text}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FF6B00] py-4 text-base font-semibold text-white shadow-lg shadow-orange-200 transition hover:bg-[#e85f00] disabled:opacity-70"
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Phone className="h-5 w-5" />
          )}
          {type === "dat-xe" ? "Gửi yêu cầu đặt xe" : "Gửi yêu cầu thuê xe"}
        </button>
      </form>
    </div>
  );
}
