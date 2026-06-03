import { LegalLayout } from "@/components/legal-layout";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Chính sách bảo mật",
};

export default function PrivacyPage() {
  return (
    <LegalLayout title="Chính sách bảo mật dữ liệu cá nhân">
      <p>Cập nhật lần cuối: {new Date().toLocaleDateString("vi-VN")}</p>

      <h2>1. Phạm vi</h2>
      <p>
        Chính sách này áp dụng cho website {siteConfig.name} ({siteConfig.brand}
        ) và form đặt xe / thuê xe trực tuyến. Chúng tôi tuân thủ quy định bảo
        vệ dữ liệu cá nhân tại Việt Nam.
      </p>

      <h2>2. Dữ liệu thu thập</h2>
      <ul>
        <li>Họ tên, số điện thoại</li>
        <li>Loại dịch vụ, tuyến đường, thời gian khởi hành (nếu bạn cung cấp)</li>
        <li>Ghi chú và thông tin kỹ thuật cơ bản (thời gian gửi form)</li>
      </ul>

      <h2>3. Mục đích sử dụng</h2>
      <ul>
        <li>Liên hệ tư vấn, xác nhận và xử lý yêu cầu đặt xe / thuê xe</li>
        <li>Hiển thị trên hệ thống quản lý nội bộ cho nhân viên được phân quyền</li>
        <li>Cải thiện chất lượng dịch vụ và hỗ trợ khách hàng</li>
      </ul>

      <h2>4. Lưu trữ & bảo mật</h2>
      <p>
        Dữ liệu được lưu trên máy chủ bảo mật của doanh nghiệp. Chúng tôi không
        bán dữ liệu cá nhân cho bên thứ ba. Chỉ nhân viên có thẩm quyền mới truy
        cập thông tin đặt xe.
      </p>

      <h2>5. Quyền của bạn</h2>
      <p>
        Bạn có quyền yêu cầu chỉnh sửa, xóa hoặc rút lại đồng ý xử lý dữ liệu
        bằng cách liên hệ {siteConfig.email} hoặc hotline {siteConfig.hotline}.
      </p>

      <h2>6. Liên hệ</h2>
      <p>
        {siteConfig.companyLegalName}
        <br />
        {siteConfig.address}
        <br />
        Email: {siteConfig.email}
      </p>
    </LegalLayout>
  );
}
