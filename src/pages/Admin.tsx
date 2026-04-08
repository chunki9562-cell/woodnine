import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  Settings, 
  Plus, 
  LogOut, 
  Edit2, 
  Trash2,
  Save
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { siteConfig } from "@/constants";

/**
 * 관리자 페이지 컴포넌트
 * 포트폴리오 관리 및 사이트 기본 설정을 담당합니다.
 * 현재는 데모를 위해 'admin123' 비밀번호로 접근 가능합니다.
 */
export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState("");

  // 로그인 처리 함수
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") { // 실제 운영 시에는 Firebase Auth 등을 사용해야 합니다.
      setIsLoggedIn(true);
      toast.success("관리자 모드로 로그인되었습니다.");
    } else {
      toast.error("비밀번호가 올바르지 않습니다.");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6">
        <Card className="w-full max-w-md bg-white/5 border-white/10">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-white">우드나인 관리자</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm text-white/70">비밀번호</label>
                <Input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="bg-white/5 border-white/10 text-white"
                  placeholder="관리자 비밀번호를 입력하세요"
                />
              </div>
              <Button className="w-full bg-primary text-black font-bold">로그인</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl font-bold text-white">관리자 대시보드</h1>
            <p className="text-white/50">웹사이트의 콘텐츠와 설정을 관리합니다.</p>
          </div>
          <Button variant="outline" onClick={() => setIsLoggedIn(false)} className="border-white/10 text-white hover:bg-white/5">
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
        </div>

        <Tabs defaultValue="portfolio" className="space-y-8">
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="portfolio" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              <ImageIcon className="w-4 h-4 mr-2" />
              포트폴리오 관리
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-primary data-[state=active]:text-black">
              <Settings className="w-4 h-4 mr-2" />
              사이트 설정
            </TabsTrigger>
          </TabsList>

          <TabsContent value="portfolio" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-white">시공 사례 목록</h2>
              <Button className="bg-primary text-black font-bold">
                <Plus className="w-4 h-4 mr-2" />
                새 사례 추가
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="bg-white/5 border-white/10 overflow-hidden">
                  <div className="aspect-video bg-white/10" />
                  <CardContent className="p-4">
                    <h3 className="text-white font-bold mb-2">샘플 시공 사례 {i}</h3>
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="ghost" className="text-white/50 hover:text-white">
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">기본 정보 설정</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm text-white/70">회사명</label>
                    <Input defaultValue={siteConfig.name} className="bg-white/5 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/70">연락처</label>
                    <Input defaultValue={siteConfig.contact.phone} className="bg-white/5 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/70">이메일</label>
                    <Input defaultValue={siteConfig.contact.email} className="bg-white/5 border-white/10 text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-white/70">인스타그램 ID</label>
                    <Input defaultValue={siteConfig.contact.instagram} className="bg-white/5 border-white/10 text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">주소</label>
                  <Input defaultValue={siteConfig.contact.address} className="bg-white/5 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">사이트 설명</label>
                  <Textarea defaultValue={siteConfig.description} className="bg-white/5 border-white/10 text-white" />
                </div>
                <Button className="bg-primary text-black font-bold">
                  <Save className="w-4 h-4 mr-2" />
                  설정 저장하기
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
