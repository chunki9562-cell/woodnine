import { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  name: "우드나인 (Wood9)",
  description: "전문적인 합성목재 시공 및 데크 전문 회사",
  contact: {
    phone: "010-1234-5678",
    email: "contact@wood9.com",
    address: "경기도 용인시 처인구 어느길 123",
    kakao: "wood9_official",
    instagram: "wood9_deck",
  },
};

export const navItems = [
  { title: "홈", href: "/" },
  { title: "회사소개", href: "/about" },
  { title: "시공서비스", href: "/services" },
  { title: "포트폴리오", href: "/portfolio" },
  { title: "상담문의", href: "/contact" },
];
