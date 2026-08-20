import { NextResponse } from "next/server";
import {
  forwardToBackend,
  forwardToWebhook,
  saveLead,
  type LeadPayload,
} from "@/lib/leads";
import { leadSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Dữ liệu không hợp lệ", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const payload: LeadPayload = {
      ...parsed.data,
      source: "web-landing",
    };

    // Ưu tiên tạo PENDING trên hệ thống quản lý (không cần đăng nhập).
    const backend = await forwardToBackend(payload);
    if (!backend.ok) {
      // Fallback local file nếu backend chưa cấu hình / down — vẫn ghi nhận trên web.
      console.error("Backend consultation failed:", backend.message);
      const hasApiBase = Boolean(
        (process.env.VUIGA_API_BASE_URL || process.env.LEADS_API_BASE_URL || "").trim(),
      );
      if (hasApiBase) {
        return NextResponse.json(
          {
            error:
              backend.message ||
              "Không gửi được yêu cầu tới hệ thống quản lý. Vui lòng gọi hotline.",
          },
          { status: 502 },
        );
      }
    }

    const lead = await saveLead(payload);
    if (backend.requestId) {
      lead.requestId = backend.requestId;
    }

    try {
      await forwardToWebhook(lead);
    } catch (webhookError) {
      console.error("Webhook error:", webhookError);
    }

    return NextResponse.json({
      success: true,
      message:
        "Đã ghi nhận yêu cầu. Nhân viên Vũ Gia sẽ gọi tư vấn trong thời gian sớm nhất.",
      id: lead.id,
      requestId: backend.requestId ?? null,
    });
  } catch {
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu. Vui lòng thử lại hoặc gọi hotline." },
      { status: 500 },
    );
  }
}
