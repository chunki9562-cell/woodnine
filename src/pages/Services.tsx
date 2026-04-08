import { motion } from "motion/react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "합성목재 데크 시공",
    description: "천연 목재의 질감은 살리고 내구성은 극대화한 합성목재를 사용하여, 썩지 않고 관리가 편한 고품격 데크를 시공합니다.",
    features: ["반영구적 수명", "오염 및 습기에 강함", "다양한 컬러 및 패턴", "친환경 소재 사용"],
    image: "https://images.unsplash.com/photo-1590059132718-5923f78195d2?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "디자인 난간 및 펜스",
    description: "안전은 기본, 공간의 미적 완성도를 높여주는 디자인 난간과 펜스를 시공합니다. 알루미늄, 강화유리 등 다양한 소재와 결합 가능합니다.",
    features: ["견고한 구조 설계", "세련된 디자인 라인", "부식 방지 특수 코팅", "맞춤형 높이 조절"],
    image: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "합성목재 사이딩 (외벽)",
    description: "건축물의 외관을 현대적이고 고급스럽게 변신시키는 합성목재 사이딩 시공입니다. 단열 성능 향상과 외벽 보호 효과가 탁월합니다.",
    features: ["우수한 단열 효과", "변색 및 변형 방지", "간편한 유지보수", "건축물 가치 상승"],
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter"
          >
            시공 서비스
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            우드나인만의 전문 기술력으로 완성하는 프리미엄 시공 서비스를 소개합니다. 
            자재 선정부터 마감까지 완벽을 기합니다.
          </motion.p>
        </div>

        <div className="space-y-32">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-16 items-center`}
            >
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 1 ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex-1 space-y-8"
              >
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  {service.title}
                </h2>
                <p className="text-white/60 text-lg leading-relaxed">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-white/80">
                      <CheckCircle2 className="text-primary w-5 h-5 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Button asChild className="bg-primary text-black hover:bg-primary/90 rounded-full px-8 h-12 font-bold">
                    <Link to="/contact">
                      상담 예약하기
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex-1 w-full"
              >
                <div className="aspect-[16/10] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-primary/5">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="mt-40">
          <div className="text-center mb-20">
            <h2 className="text-3xl font-bold text-white mb-4">시공 프로세스</h2>
            <p className="text-white/50">체계적인 단계별 시공으로 완벽한 결과물을 만듭니다.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "상담 및 현장 방문", desc: "고객님의 요구사항을 파악하고 현장을 정밀 실측합니다." },
              { step: "02", title: "디자인 및 견적", desc: "최적의 디자인 설계와 투명한 견적서를 제안합니다." },
              { step: "03", title: "정밀 시공", desc: "전문 시공팀이 숙련된 기술로 안전하고 꼼꼼하게 시공합니다." },
              { step: "04", title: "검수 및 인도", desc: "최종 마감 상태를 확인하고 사후 관리 방법을 안내합니다." }
            ].map((item, index) => (
              <div key={index} className="relative p-8 rounded-2xl bg-white/5 border border-white/10">
                <span className="text-4xl font-black text-primary/20 absolute top-4 right-6">{item.step}</span>
                <h4 className="text-xl font-bold text-white mb-4 relative z-10">{item.title}</h4>
                <p className="text-white/40 text-sm leading-relaxed relative z-10">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
