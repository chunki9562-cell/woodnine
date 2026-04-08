import { Link } from "react-router-dom";
import { Hammer, Instagram, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { siteConfig, navItems } from "@/constants";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-lg">
              <Hammer className="text-black w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tighter text-white">
              우드나인
            </span>
          </Link>
          <p className="text-white/50 text-sm leading-relaxed">
            {siteConfig.description}
            <br />
            최고의 기술력과 감각적인 디자인으로
            <br />
            당신의 공간을 완성합니다.
          </p>
          <div className="flex items-center gap-4">
            <a href={`https://instagram.com/${siteConfig.contact.instagram}`} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <Instagram className="w-5 h-5 text-white/70" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors">
              <MessageCircle className="w-5 h-5 text-white/70" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">바로가기</h4>
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link to={item.href} className="text-white/50 text-sm hover:text-primary transition-colors">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">시공 서비스</h4>
          <ul className="space-y-4">
            <li><Link to="/services" className="text-white/50 text-sm hover:text-primary transition-colors">합성목재 데크</Link></li>
            <li><Link to="/services" className="text-white/50 text-sm hover:text-primary transition-colors">디자인 난간</Link></li>
            <li><Link to="/services" className="text-white/50 text-sm hover:text-primary transition-colors">외벽 사이딩</Link></li>
            <li><Link to="/services" className="text-white/50 text-sm hover:text-primary transition-colors">조경 및 펜스</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">고객 센터</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              {siteConfig.contact.phone}
            </li>
            <li className="flex items-center gap-3 text-white/50 text-sm">
              <Mail className="w-4 h-4 text-primary" />
              {siteConfig.contact.email}
            </li>
            <li className="flex items-center gap-3 text-white/50 text-sm leading-tight">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              {siteConfig.contact.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center">
        <p className="text-white/30 text-xs">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
