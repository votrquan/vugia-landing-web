/** Ảnh thật Vũ Gia Taxi — nguồn: public/images/vugia-picture */
const vugia = "/images/vugia-picture" as const;

export const vugiaPictures = {
  /** Xe VF5 có decal Vũ Gia trên đường — hero chính */
  heroDriving: `${vugia}/hero-driving.jpg`,
  /** Toàn cảnh đội xe tại khu tưởng niệm — hero / phủ sóng */
  heroFleetMemorial: `${vugia}/hero-fleet-memorial.jpg`,
  /** Mặt trước xe taxi VF5 */
  carVf5Taxi: `${vugia}/car-vf5-taxi.jpg`,
  /** Đội xe gồm xe 4 chỗ + xe 7 chỗ */
  fleetWithVan: `${vugia}/fleet-with-van.jpg`,
  /** Flycam đội xe VinFast */
  fleetAerial: `${vugia}/fleet-aerial.jpg`,
  /** Lễ khai trương đội xe + tài xế */
  fleetCeremony: `${vugia}/fleet-ceremony.jpg`,
  /** Hàng xe VF5 đồng bộ */
  fleetRow: `${vugia}/fleet-row.jpg`,
  /** Đội ngũ tài xế tập thể */
  teamDrivers: `${vugia}/team-drivers.jpg`,
  /** Đội ngũ tại đài tưởng niệm */
  teamMonument: `${vugia}/team-monument.jpg`,
  /** Lễ bàn giao — backdrop Hội An */
  handoverHoiAn: `${vugia}/handover-hoi-an.jpg`,
  /** Lễ bàn giao VinFast rộng */
  handoverWide: `${vugia}/handover-wide.jpg`,
  /** Xe mới tại Hiệp hội Doanh nghiệp Quảng Nam */
  fleetParking: `${vugia}/fleet-parking.jpg`,
} as const;

export const stockImages = {
  heroElectric: vugiaPictures.heroDriving,
  heroCity: vugiaPictures.teamDrivers,
  heroRoad: vugiaPictures.heroFleetMemorial,
  serviceCarpool: vugiaPictures.fleetCeremony,
  serviceCar: vugiaPictures.fleetRow,
  serviceVan: vugiaPictures.fleetWithVan,
  serviceBike: "/images/app-motorbike.png",
  routeCoast: vugiaPictures.handoverHoiAn,
  routeCity: vugiaPictures.teamMonument,
  promoDriver: vugiaPictures.teamDrivers,
  promoFleet: vugiaPictures.fleetAerial,
  journey1: vugiaPictures.fleetAerial,
  journey2: vugiaPictures.fleetCeremony,
  journey3: vugiaPictures.carVf5Taxi,
  journey4: vugiaPictures.teamMonument,
  coverage: vugiaPictures.heroFleetMemorial,
  appBg: vugiaPictures.handoverWide,
} as const;

export const brandAssets = {
  logo: "/vugia-logo.png",
  logoJpeg: "/vugia-logo.jpeg",
  favicon: "/vugia-logo.ico",
  car: vugiaPictures.carVf5Taxi,
} as const;

export const localImages = {
  car: brandAssets.car,
  appHome: "/images/app-home.png",
  appMotorbike: "/images/app-motorbike.png",
  appLogin: "/images/app-login.png",
} as const;
