export interface NavItem {
  title: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  date: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  contact: {
    phone: string;
    email: string;
    address: string;
    kakao: string;
    instagram: string;
  };
}
