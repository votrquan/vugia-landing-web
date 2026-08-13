# Vũ Gia Taxi – Landing Page

Website chính thức cho **vugiataxi**: đặt xe, thuê xe, tư vấn qua số điện thoại. Giao diện tham khảo [Green SM](https://www.greensm.com/vn-vi), tối giản cho doanh nghiệp vận tải.

## Tính năng

- Landing page tiếng Việt, responsive
- Form **Đặt xe** / **Thuê xe** với SĐT, tuyến, giờ khởi hành
- API `POST /api/leads` lưu yêu cầu vào `data/leads.json`
- Webhook tuỳ chọn (`LEADS_WEBHOOK_URL`) để đồng bộ **Vũ Gia Admin**
- Trang pháp lý: `/privacy-policy` (App Store), Điều khoản, Liên hệ
- URL khai báo App Store: `https://www.vugiataxi.com/privacy-policy`

## Chạy local

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Kết nối phần mềm quản lý

1. **Webhook**: đặt `LEADS_WEBHOOK_URL` trỏ tới API admin; body JSON gồm `phone`, `fullName`, `serviceType`, `type`, `route`, `departureAt`, `status: pending`.
2. **Đọc file**: trong môi trường dev, xem `data/leads.json` sau mỗi lần gửi form.

Payload mẫu:

```json
{
  "id": "uuid",
  "type": "dat-xe",
  "serviceType": "bao-xe-4",
  "fullName": "Nguyễn Văn A",
  "phone": "02353567567",
  "route": "Đà Nẵng → Tam Kỳ",
  "status": "pending",
  "source": "web-landing",
  "createdAt": "2026-06-03T..."
}
```

## Tuỳ chỉnh thương hiệu

Sửa `src/lib/site-config.ts` (hotline, email, địa chỉ pháp lý, tuyến đường).

## Triển khai (HTTPS bắt buộc cho Apple / doanh nghiệp)

```bash
npm run build
npm start
```

Deploy lên Vercel, Railway hoặc VPS với domain riêng (ví dụ `https://vugiataxi.vn`).

## Checklist Apple / website doanh nghiệp

- [ ] Domain HTTPS với thông tin công ty khớp đăng ký
- [ ] Cập nhật địa chỉ, MST, email thật trong `site-config.ts` và trang Liên hệ
- [ ] Liên kết Chính sách bảo mật & Điều khoản ở footer
- [ ] Form hoạt động, hotline trả lời được khi Apple kiểm tra
