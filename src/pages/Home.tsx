import Hero from "@/components/home/Hero";
import { motion } from "motion/react";
import { Hammer, Shield, Palette, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: <Shield className="w-8 h-8 text-primary" />,
    title: "압도적 내구성",
    description: "수분과 부식에 강한 최고급 합성목재만을 사용하여 반영구적인 수명을 보장합니다."
  },
  {
    icon: <Palette className="w-8 h-8 text-primary" />,
    title: "감각적 디자인",
    description: "공간의 특성과 고객의 취향을 반영한 맞춤형 디자인 설계를 제안합니다."
  },
  {
    icon: <Hammer className="w-8 h-8 text-primary" />,
    title: "정밀한 시공",
    description: "수년간의 노하우를 가진 전문 시공팀이 오차 없는 완벽한 마감을 약속합니다."
  },
  {
    icon: <Clock className="w-8 h-8 text-primary" />,
    title: "철저한 사후관리",
    description: "시공 후에도 안심하고 사용하실 수 있도록 체계적인 A/S 시스템을 운영합니다."
  }
];

/**
 * 홈 페이지 컴포넌트
 * 히어로 섹션, 주요 특징, CTA 섹션을 포함합니다.
 */
export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* 메인 히어로 섹션: 고해상도 이미지와 핵심 슬로건 */}
      <Hero />
      
      {/* 특징 섹션: 우드나인의 4가지 핵심 강점 (내구성, 디자인, 시공, A/S) */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Why Wood9</h2>
            <p className="text-3xl md:text-5xl font-bold text-white tracking-tighter">우드나인이 제안하는<br />프리미엄의 기준</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1513584684374-8bdb7489feef?auto=format&fit=crop&q=80&w=2000" 
            alt="Modern House" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/80" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter">
            당신의 공간을<br />가장 아름답게 만듭니다
          </h2>
          <p className="text-lg text-white/60 mb-12 max-w-2xl mx-auto">
            합성목재 데크 시공, 더 이상 고민하지 마세요. 
            우드나인의 전문가들이 최적의 솔루션을 찾아드립니다.
          </p>
          <Button size="lg" className="bg-primary text-black hover:bg-primary/90 rounded-full px-10 h-14 text-lg font-bold">
            지금 바로 무료 견적 받기
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
