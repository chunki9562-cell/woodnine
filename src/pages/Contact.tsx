import React, { useState } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { siteConfig } from "@/constants";
import { toast } from "sonner";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://formspree.io/f/xgopqjrp", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        toast.success("문의가 성공적으로 접수되었습니다. 곧 연락드리겠습니다.");
        (e.target as HTMLFormElement).reset();
      } else {
        const data = await response.json();
        if (Object.hasOwn(data, 'errors')) {
          toast.error(data.errors.map((error: any) => error.message).join(", "));
        } else {
          toast.error("문의 접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.");
        }
      }
    } catch (error) {
      toast.error("네트워크 오류가 발생했습니다. 인터넷 연결을 확인해 주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 bg-black min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <motion.h1 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tighter"
            >
              프로젝트 문의
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white/50 text-lg mb-12 leading-relaxed"
            >
              우드나인은 고객님의 소중한 공간을 위해 최선을 다합니다. 
              시공 견적, 자재 문의 등 궁금하신 점을 남겨주시면 
              전문가가 친절히 상담해 드립니다.
            </motion.p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">전화 상담</h4>
                  <p className="text-white/50">{siteConfig.contact.phone}</p>
                  <p className="text-white/30 text-xs mt-1">평일 09:00 - 18:00 (주말/공휴일 휴무)</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">이메일 문의</h4>
                  <p className="text-white/50">{siteConfig.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">오시는 길</h4>
                  <p className="text-white/50">{siteConfig.contact.address}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-white/5 border-white/10 p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/70 ml-1">성함</label>
                    <Input 
                      name="name"
                      placeholder="홍길동" 
                      className="bg-white/5 border-white/10 text-white h-12 focus:border-primary"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/70 ml-1">연락처</label>
                    <Input 
                      name="phone"
                      placeholder="010-0000-0000" 
                      className="bg-white/5 border-white/10 text-white h-12 focus:border-primary"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70 ml-1">시공 장소</label>
                  <Input 
                    name="location"
                    placeholder="시공 예정 지역 (예: 경기도 용인시)" 
                    className="bg-white/5 border-white/10 text-white h-12 focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/70 ml-1">문의 내용</label>
                  <Textarea 
                    name="message"
                    placeholder="시공 면적, 자재 종류 등 상세 내용을 적어주세요." 
                    className="bg-white/5 border-white/10 text-white min-h-[150px] focus:border-primary"
                    required
                  />
                </div>

                <Button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-black hover:bg-primary/90 h-14 text-lg font-bold rounded-xl"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      전송 중...
                    </>
                  ) : (
                    <>
                      문의 보내기
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </Button>
                
                <p className="text-center text-white/30 text-xs">
                  개인정보 수집 및 이용에 동의함으로 간주됩니다.
                </p>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
