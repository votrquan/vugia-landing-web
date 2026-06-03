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
