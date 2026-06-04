export const siteConfig = {
  name: "Vũ Gia Taxi",
  brand: "vugiataxi",
  tagline: "Di chuyển xanh – Uy tín – An toàn",
  description:
    "Dịch vụ đặt xe ghép chuyến, bao xe và thuê xe máy tự lái tại Đà Nẵng – Quảng Nam. Đội xe VinFast VF6, quản lý chuyến đi minh bạch.",
  hotline: "0235 356 7567",
  hotlineDisplay: "0235.356.7567",
  hotlineTel: "+842353567567",
  hotlineHours: "(24/7)",
  zaloUrl: "https://zalo.me/842353567567",
  zaloHours: "(7h30 - 22h00)",
  email: "hotline@vugiataxi.vn",
  address:
    "Khu vực Đà Nẵng – Tam Kỳ, Quảng Nam, Việt Nam",
  companyLegalName: "Công ty TNHH Vũ Gia Taxi",
  appVersion: "1.0.0",
  routes: [
    { id: "dn-tk", from: "Đà Nẵng", to: "Tam Kỳ", priceFrom: "100.000đ" },
    { id: "tk-dn", from: "Tam Kỳ", to: "Đà Nẵng", priceFrom: "100.000đ" },
  ],
  services: [
    {
      id: "ghep-chuyen",
      title: "Ghép chuyến",
      subtitle: "Tiết kiệm – Đúng giờ",
      icon: "users" as const,
      color: "orange",
    },
    {
      id: "bao-xe-4",
      title: "Bao xe 4 chỗ",
      subtitle: "Riêng tư – VinFast VF6",
      icon: "car" as const,
      color: "blue",
    },
    {
      id: "bao-xe-7",
      title: "Bao xe 7 chỗ",
      subtitle: "Gia đình – Nhóm",
      icon: "car" as const,
      color: "purple",
    },
    {
      id: "thue-xe-may",
      title: "Thuê xe máy tự lái",
      subtitle: "Từ 100.000đ/ngày",
      icon: "bike" as const,
      color: "green",
    },
  ],
  stats: [
    { end: 148, suffix: "+", label: "Chuyến mỗi ngày" },
    { end: 61, suffix: "+", label: "Lịch chạy cố định" },
    { label: "Tổng đài tư vấn", staticValue: "24/7" },
    { end: 100, suffix: "%", label: "Xe điện VinFast" },
  ],
};
