import { promises as fs } from "fs";
import path from "path";

export type LeadType = "dat-xe" | "thue-xe";

export type LeadPayload = {
  type: LeadType;
  serviceType: string;
  fullName: string;
  phone: string;
  route?: string;
  departureAt?: string;
  note?: string;
  source: "web-landing";
};

export type StoredLead = LeadPayload & {
  id: string;
  createdAt: string;
  status: "pending";
  requestId?: number;
};

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

async function ensureDataFile(): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(LEADS_FILE);
  } catch {
    await fs.writeFile(LEADS_FILE, "[]", "utf-8");
  }
}

export async function saveLead(payload: LeadPayload): Promise<StoredLead> {
  await ensureDataFile();
  const raw = await fs.readFile(LEADS_FILE, "utf-8");
  const leads = JSON.parse(raw) as StoredLead[];
  const lead: StoredLead = {
    ...payload,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: "pending",
  };
  leads.unshift(lead);
  await fs.writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  return lead;
}

/** Gửi sang Spring public API → tạo trip_order_request PENDING trên admin. */
export async function forwardToBackend(payload: LeadPayload): Promise<{
  ok: boolean;
  requestId?: number;
  message?: string;
}> {
  const base = (process.env.VUIGA_API_BASE_URL || process.env.LEADS_API_BASE_URL || "")
    .trim()
    .replace(/\/+$/, "");
  if (!base) {
    return { ok: false, message: "VUIGA_API_BASE_URL chưa cấu hình" };
  }

  const url = `${base}/api/public/consultation-requests`;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(process.env.LEADS_API_SECRET
          ? { Authorization: `Bearer ${process.env.LEADS_API_SECRET}` }
          : {}),
      },
      body: JSON.stringify({
        type: payload.type,
        serviceType: payload.serviceType,
        fullName: payload.fullName,
        phone: payload.phone,
        route: payload.route,
        departureAt: payload.departureAt,
        note: payload.note,
        source: payload.source,
      }),
      signal: AbortSignal.timeout(15_000),
    });

    const raw = await res.text();
    let data: {
      success?: boolean;
      message?: string;
      data?: { requestId?: number };
    } = {};
    try {
      data = raw ? (JSON.parse(raw) as typeof data) : {};
    } catch {
      data = {};
    }

    if (!res.ok || data.success === false) {
      return {
        ok: false,
        message:
          data.message ||
          (res.status >= 500
            ? `Hệ thống quản lý không phản hồi (HTTP ${res.status}). Kiểm tra VUIGA_API_BASE_URL / backend.`
            : `Backend lỗi HTTP ${res.status}`),
      };
    }

    return {
      ok: true,
      requestId: data.data?.requestId,
      message: data.message,
    };
  } catch (err) {
    const reason = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      message: `Không kết nối được hệ thống quản lý (${reason}).`,
    };
  }
}

export async function forwardToWebhook(lead: StoredLead): Promise<void> {
  const webhookUrl = process.env.LEADS_WEBHOOK_URL;
  if (!webhookUrl) return;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEADS_WEBHOOK_SECRET
        ? { Authorization: `Bearer ${process.env.LEADS_WEBHOOK_SECRET}` }
        : {}),
    },
    body: JSON.stringify(lead),
  });

  if (!res.ok) {
    throw new Error(`Webhook failed: ${res.status}`);
  }
}
