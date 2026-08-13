import { LegalLayout } from "@/components/legal-layout";
import { siteConfig } from "@/lib/site-config";

export const metadata = {
  title: "Điều khoản sử dụng",
};

export default function TermsPage() {
  return (
    <LegalLayout title="Điều khoản sử dụng website">
      <p>Cập nhật lần cuối: {new Date().toLocaleDateString("vi-VN")}</p>

      <h2>1. Chấp nhận điều khoản</h2>
      <p>
        Khi truy cập website / ứng dụng và gửi yêu cầu đặt xe / thuê xe, bạn
        đồng ý với các điều khoản dưới đây và{" "}
        <a href="/privacy-policy">chính sách bảo mật</a> của {siteConfig.name}.
      </p>

      <h2>2. Dịch vụ</h2>
      <p>
        Website cung cấp thông tin dịch vụ vận tải hành khách, bao xe và cho
        thuê phương tiện. Việc gửi form trên web là yêu cầu tư vấn; hợp đồng
        vận chuyển chỉ có hiệu lực sau khi nhân viên xác nhận qua điện thoại
        hoặc ứng dụng chính thức.
      </p>

      <h2>3. Trách nhiệm người dùng</h2>
      <ul>
        <li>Cung cấp thông tin chính xác, đặc biệt số điện thoại liên lạc</li>
        <li>Không sử dụng website cho mục đích trái pháp luật</li>
        <li>Tuân thủ quy định an toàn giao thông khi sử dụng dịch vụ</li>
      </ul>

      <h2>4. Giá & thanh toán</h2>
      <p>
        Giá hiển thị trên website mang tính tham khảo. Giá chính thức do nhân
        viên tư vấn theo lịch, loại xe và thời điểm cụ thể.
      </p>

      <h2>5. Giới hạn trách nhiệm</h2>
      <p>
        {siteConfig.companyLegalName} không chịu trách nhiệm cho gián đoạn do
        sự cố kỹ thuật ngoài tầm kiểm soát hợp lý. Chúng tôi nỗ lực duy trì
        website hoạt động ổn định.
      </p>

      <h2>6. Liên hệ</h2>
      <p>
        Hotline: {siteConfig.hotline} · Email: {siteConfig.email}
      </p>
    </LegalLayout>
  );
}
