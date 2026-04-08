import { motion } from "motion/react";
import { Hammer, Users, Award, Target } from "lucide-react";
import { siteConfig } from "@/constants";

export default function About() {
  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-primary font-bold uppercase tracking-[0.3em] mb-4">About Wood9</h2>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter leading-tight">
              나무의 따뜻함과<br />
              기술의 정교함이 만나는 곳
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              우드나인은 합성목재 시공 전문 기업으로서, 다년간의 현장 경험과 
              차별화된 기술력을 바탕으로 최상의 공간을 창조합니다. 
              우리는 단순한 데크 설치를 넘어, 고객의 삶의 질을 높이는 
              가치 있는 공간을 만드는 것을 목표로 합니다.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">500+</h3>
                <p className="text-white/40 text-sm">누적 시공 사례</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">100%</h3>
                <p className="text-white/40 text-sm">고객 만족도</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000" 
                alt="Woodworking" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-primary p-8 rounded-2xl hidden md:block">
              <Hammer className="text-black w-10 h-10" />
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          <div className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
              <Target className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">우리의 미션</h3>
            <p className="text-white/50 leading-relaxed">
              지속 가능한 소재와 혁신적인 시공법을 통해 
              자연과 조화를 이루는 아름다운 주거 환경을 제공합니다.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
              <Award className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">전문성</h3>
            <p className="text-white/50 leading-relaxed">
              국가 공인 자격증을 보유한 전문 기술진이 
              설계부터 시공까지 책임지고 완벽하게 수행합니다.
            </p>
          </div>
          <div className="space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">
              <Users className="text-primary w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-white">신뢰</h3>
            <p className="text-white/50 leading-relaxed">
              투명한 견적 산출과 정직한 자재 사용으로 
              고객과의 신뢰를 최우선 가치로 생각합니다.
            </p>
          </div>
        </div>

        {/* Philosophy Section */}
        <div className="bg-white/5 rounded-3xl p-12 md:p-20 text-center border border-white/10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 tracking-tighter">
            "우드나인은 공간에 숨을 불어넣습니다"
          </h2>
          <p className="text-white/60 text-lg max-w-3xl mx-auto leading-relaxed">
            우리가 만드는 데크는 단순히 밟고 지나가는 바닥이 아닙니다. 
            가족이 모여 웃음꽃을 피우고, 지친 하루의 끝에 휴식을 취하며, 
            계절의 변화를 온몸으로 느끼는 소중한 삶의 무대입니다. 
            그 무대를 가장 견고하고 아름답게 만드는 것이 우드나인의 철학입니다.
          </p>
        </div>
      </div>
    </div>
  );
}
