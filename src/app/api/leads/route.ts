import { NextResponse } from "next/server";
import { forwardToWebhook, saveLead, type LeadPayload } from "@/lib/leads";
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

    const lead = await saveLead(payload);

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
    });
  } catch {
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu. Vui lòng thử lại hoặc gọi hotline." },
      { status: 500 },
    );
  }
}
