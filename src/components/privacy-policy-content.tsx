import { siteConfig } from "@/lib/site-config";

/** Nội dung chính sách bảo mật dùng chung cho website và App Store. */
export function PrivacyPolicyContent() {
  return (
    <>
      <p>Cập nhật lần cuối: 13/08/2026</p>

      <h2>1. Phạm vi áp dụng</h2>
      <p>
        Chính sách này áp dụng cho website{" "}
        <a href={siteConfig.websiteUrl}>{siteConfig.websiteUrl}</a>, ứng dụng
        di động {siteConfig.brand} (iOS / Android) và các form đặt xe / thuê xe
        trực tuyến của {siteConfig.name}. Chúng tôi tuân thủ quy định bảo vệ dữ
        liệu cá nhân tại Việt Nam.
      </p>

      <h2>2. Dữ liệu thu thập</h2>
      <p>Tùy theo cách bạn sử dụng dịch vụ, chúng tôi có thể thu thập:</p>
      <ul>
        <li>Họ tên, số điện thoại, địa chỉ email</li>
        <li>
          Thông tin tài khoản (mật khẩu được mã hóa; mã OTP xác thực gửi qua
          email)
        </li>
        <li>
          Thông tin đặt xe: loại dịch vụ, tuyến đường, thời gian khởi hành, số
          lượng hành khách, ghi chú
        </li>
        <li>
          Lịch sử chuyến / hoạt động trên ứng dụng và yêu cầu gửi từ website
        </li>
        <li>
          Thông tin kỹ thuật cơ bản (loại thiết bị, hệ điều hành, thời gian truy
          cập) phục vụ vận hành và bảo mật
        </li>
      </ul>
      <p>
        Chúng tôi không yêu cầu quyền truy cập vị trí liên tục ngoài phạm vi cần
        thiết để cung cấp dịch vụ đặt xe / hỗ trợ chuyến (nếu bạn cho phép trên
        thiết bị).
      </p>

      <h2>3. Mục đích sử dụng</h2>
      <ul>
        <li>Tạo và quản lý tài khoản, xác thực đăng nhập / đăng ký</li>
        <li>
          Liên hệ tư vấn, xác nhận và xử lý yêu cầu đặt xe / thuê xe / ghép
          chuyến
        </li>
        <li>
          Hiển thị trên hệ thống quản lý nội bộ cho nhân viên được phân quyền
        </li>
        <li>Gửi thông báo liên quan đến chuyến đi và hỗ trợ khách hàng</li>
        <li>Cải thiện chất lượng dịch vụ, phát hiện gian lận và bảo mật hệ thống</li>
      </ul>

      <h2>4. Lưu trữ & bảo mật</h2>
      <p>
        Dữ liệu được lưu trên máy chủ bảo mật của doanh nghiệp hoặc nhà cung cấp
        hạ tầng được ủy quyền. Chúng tôi áp dụng biện pháp kỹ thuật và tổ chức
        hợp lý để bảo vệ dữ liệu cá nhân. Chỉ nhân viên có thẩm quyền mới được
        truy cập thông tin cần thiết để thực hiện công việc.
      </p>

      <h2>5. Chia sẻ dữ liệu</h2>
      <p>
        Chúng tôi không bán dữ liệu cá nhân cho bên thứ ba. Dữ liệu chỉ được chia
        sẻ khi:
      </p>
      <ul>
        <li>Cần thiết để vận hành dịch vụ (ví dụ: nhà cung cấp email OTP, hosting)</li>
        <li>Có yêu cầu của cơ quan nhà nước có thẩm quyền theo pháp luật</li>
        <li>Bạn đồng ý rõ ràng trong từng trường hợp cụ thể</li>
      </ul>

      <h2>6. Quyền của bạn</h2>
      <p>
        Bạn có quyền yêu cầu truy cập, chỉnh sửa, xóa hoặc rút lại đồng ý xử lý
        dữ liệu bằng cách liên hệ {siteConfig.email} hoặc hotline{" "}
        {siteConfig.hotline}. Đối với tài khoản trên ứng dụng, bạn cũng có thể
        cập nhật một số thông tin trong phần tài khoản (nếu có).
      </p>

      <h2>7. Trẻ em</h2>
      <p>
        Dịch vụ không hướng đến trẻ em dưới 13 tuổi. Nếu bạn cho rằng chúng tôi
        đã thu thập dữ liệu của trẻ em mà không có sự đồng ý phù hợp, vui lòng
        liên hệ để chúng tôi xử lý.
      </p>

      <h2>8. Thay đổi chính sách</h2>
      <p>
        Chúng tôi có thể cập nhật chính sách này theo thời gian. Phiên bản mới sẽ
        được đăng tại trang này kèm ngày cập nhật. Việc tiếp tục sử dụng website
        hoặc ứng dụng sau khi cập nhật đồng nghĩa với việc bạn chấp nhận các thay
        đổi (trừ khi pháp luật yêu cầu đồng ý rõ ràng hơn).
      </p>

      <h2>9. Liên hệ</h2>
      <p>
        {siteConfig.companyLegalName}
        <br />
        {siteConfig.address}
        <br />
        Email: {siteConfig.email}
        <br />
        Hotline: {siteConfig.hotline}
      </p>
    </>
  );
}
