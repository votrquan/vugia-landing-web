import { z } from "zod";

const phoneRegex = /^(0|\+84)(2\d{8,9}|[3-9]\d{8})$/;

export const leadSchema = z.object({
  type: z.enum(["dat-xe", "thue-xe"]),
  serviceType: z.string().min(1, "Vui lòng chọn loại dịch vụ"),
  fullName: z
    .string()
    .min(2, "Họ tên tối thiểu 2 ký tự")
    .max(80, "Họ tên quá dài"),
  phone: z
    .string()
    .transform((v) => v.replace(/\s/g, ""))
    .refine((v) => phoneRegex.test(v), {
      message: "Số điện thoại không hợp lệ (VD: 02353567567)",
    }),
  route: z.string().optional(),
  departureAt: z.string().optional(),
  note: z.string().max(500).optional(),
});

export type LeadFormValues = z.infer<typeof leadSchema>;
