import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories = ["전체", "데크", "난간", "사이딩", "기타"];

const portfolioItems = [
  {
    id: 1,
    title: "용인 전원주택 테라스 데크",
    category: "데크",
    image: "https://images.unsplash.com/photo-1590059132718-5923f78195d2?auto=format&fit=crop&q=80&w=800",
    description: "고급스러운 다크 브라운 컬러의 합성목재를 사용한 대형 테라스 시공 사례입니다."
  },
  {
    id: 2,
    title: "강남 카페 야외 테라스",
    category: "데크",
    image: "https://images.unsplash.com/photo-1591825729269-caeb344f6df2?auto=format&fit=crop&q=80&w=800",
    description: "유동인구가 많은 상업 공간에 적합한 고강도 합성목재 데크 시공입니다."
  },
  {
    id: 3,
    title: "모던 디자인 유리 난간",
    category: "난간",
    image: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=800",
    description: "탁 트인 조망을 확보하면서도 안전한 디자인 유리 난간 시공 사례입니다."
  },
  {
    id: 4,
    title: "전원주택 외벽 사이딩",
    category: "사이딩",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800",
    description: "단열 효과와 미관을 동시에 잡은 합성목재 외벽 사이딩 시공입니다."
  },
  {
    id: 5,
    title: "옥상 정원 휴게 공간",
    category: "데크",
    image: "https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&q=80&w=800",
    description: "삭막한 옥상을 아늑한 휴게 공간으로 변신시킨 시공 사례입니다."
  },
  {
    id: 6,
    title: "프라이빗 펜스 시공",
    category: "기타",
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=800",
    description: "외부 시선을 차단하면서도 세련된 디자인의 프라이빗 펜스입니다."
  }
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("전체");

  const filteredItems = activeCategory === "전체" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tighter"
          >
            시공 포트폴리오
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/50 max-w-2xl mx-auto"
          >
            우드나인의 전문성이 깃든 다양한 시공 사례를 확인해 보세요. 
            각 공간의 특성에 맞는 최적화된 시공을 제공합니다.
          </motion.p>
        </div>

        <div className="flex justify-center mb-12">
          <Tabs defaultValue="전체" onValueChange={setActiveCategory} className="w-full max-w-md">
            <TabsList className="bg-white/5 border border-white/10 w-full grid grid-cols-5">
              {categories.map(cat => (
                <TabsTrigger 
                  key={cat} 
                  value={cat}
                  className="data-[state=active]:bg-primary data-[state=active]:text-black"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="bg-white/5 border-white/10 overflow-hidden group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary text-black text-[10px] font-bold rounded-full uppercase">
                      {item.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/50 text-sm line-clamp-2">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8">
            더 많은 사례 보기
          </Button>
        </div>
      </div>
    </div>
  );
}
