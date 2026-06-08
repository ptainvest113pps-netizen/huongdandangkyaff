/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles, 
  CheckCircle, 
  X, 
  HelpCircle, 
  BookOpen, 
  ArrowRight, 
  Users, 
  Gift, 
  Map, 
  TrendingUp, 
  Compass, 
  Menu, 
  MessageCircle, 
  PlayCircle 
} from 'lucide-react';

import RegistrationModal from './components/RegistrationModal';

export default function App() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Custom navigation helper to scroll smoothly
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-brand-bg text-neutral-900 font-sans selection:bg-brand-primary selection:text-white">
      
      {/* Navigation Top Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-sm z-50 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToId('hero')}>
            <img 
              alt="Affiliate AI Logo" 
              className="h-10 w-auto hover:scale-105 transition-transform" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuABSpqDcsbdLAbwZxwkSow8r-jWvIzzHBNklrCjD3FATKAHuILUC1On17XuxuYTx65mqdAgDXxz-kggyh6cgRxSmkUjE61frIONIPhOyVdxZw4Jci46V5VgInQLu5ABJDwJKQynhQCD4VUrcEQn4iBDtmMMwj969xZ6NtWyg2eKptXQQhRm2XByG2P9kPt6luUCdRF9FVD_477KwXcSCOopID7EjAG3OCUdxktrvb0cJ_-YtHlydNGcDFvIWFKXQ3R5GU31Zp2Oezg"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-extrabold text-lg lg:text-xl text-brand-dark tracking-tight hidden sm:block">
              AI Affiliate <span className="text-brand-primary">Masterclass</span>
            </span>
          </div>

          {/* Desktop Nav Actions */}
          <nav className="hidden md:flex items-center gap-8 font-semibold text-sm text-neutral-600">
            <button onClick={() => scrollToId('problems')} className="hover:text-brand-primary transition-colors cursor-pointer text-left">Vấn Đề</button>
            <button onClick={() => scrollToId('curriculum')} className="hover:text-brand-primary transition-colors cursor-pointer text-left">Chương Trình</button>
            <button onClick={() => scrollToId('roadmap')} className="hover:text-brand-primary transition-colors cursor-pointer text-left">Lộ Trình</button>
            <button onClick={() => scrollToId('bonuses')} className="hover:text-brand-primary transition-colors cursor-pointer text-left">Đặc Quyền</button>
          </nav>

          {/* CTAs */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsRegisterOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 bg-brand-primary text-white hover:bg-brand-primary/95 font-bold px-6 py-2.5 rounded-xl text-sm transition-all shadow-sm hover:shadow-md cursor-pointer active:scale-95"
            >
              Gia Nhập Lớp Học
            </button>

            {/* Mobile Menu Icon */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 md:hidden hover:bg-neutral-100 rounded-lg text-neutral-600 transition-all cursor-pointer"
              aria-label="Toggle mobile navigation menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-100 bg-white p-6 space-y-4 shadow-lg absolute w-full left-0">
            <div className="flex flex-col gap-3 font-bold text-neutral-700">
              <button onClick={() => scrollToId('problems')} className="py-2 hover:text-brand-primary text-left">❓ Bạn đang bế tắc?</button>
              <button onClick={() => scrollToId('curriculum')} className="py-2 hover:text-brand-primary text-left">📚 Nội dung khóa học</button>
              <button onClick={() => scrollToId('roadmap')} className="py-2 hover:text-brand-primary text-left">🏁 Lộ trình thành công</button>
              <button onClick={() => scrollToId('bonuses')} className="py-2 hover:text-brand-primary text-left">🎁 Hộp tài liệu Vip</button>
            </div>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                setIsRegisterOpen(true);
              }}
              className="w-full bg-brand-primary text-white hover:bg-brand-primary/95 text-center font-bold py-3 rounded-xl block text-sm transition-all"
            >
              🚀 Nhận Vé VIP Miễn Phí
            </button>
          </div>
        )}
      </header>

      {/* Hero Section Container */}
      <section id="hero" className="relative pt-28 lg:pt-36 pb-16 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#eef2ff] via-white to-brand-bg">
        
        {/* Floating background blobs */}
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-brand-primary/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-secondary/5 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-7xl mx-auto px-6">
          
          {/* Centered Image top banner */}
          <div className="max-w-3xl mx-auto mb-12 relative animate-fade-in-down">
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-4 lg:border-8 border-white bg-white hover:scale-[1.01] transition-transform duration-300">
              <img 
                alt="AI Affiliate Workspace Preview Video" 
                className="w-full h-auto block object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBgYmAB3GCXgetdSK_ebXoaQKbBm2nqBeke5sNS4WjYKZtBSzuVI1TgEUN7DTe2rsJBMlH3k0qCG_Ouhr3n8opu569fQlOgCN-DyvsAGwvEK5H6zcHqm-1RL1uP_J4s9I5PcswwE2BW6PRWGYe1j5fo2WMCu36GjG3G6uUFE-amAOimbb9vIkAKUNWOSmfQm_5lumK4OvpZjRJ1AEDwAPcH3ijwD3rprbL6WMz4UoovbslseLfjIEpKLlcZctZzrphrX6uJgfM3Do"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-amber-400/20 rounded-full blur-2xl -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-primary/20 rounded-full blur-2xl -z-10"></div>
          </div>

          <div className="text-center max-w-3xl mx-auto space-y-6">
            <h1 className="font-display font-black text-4xl lg:text-6xl text-brand-dark leading-[1.1] tracking-tight">
              KIẾM TIỀN ONLINE CÙNG <br className="hidden sm:inline" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-brand-primary to-blue-700">
                AFFILIATE MARKETING &amp; AI
              </span>
            </h1>
            
            <p className="font-sans text-base lg:text-lg text-neutral-600 leading-relaxed mx-auto max-w-2xl">
              Hướng dẫn xây dựng hệ thống kiếm tiền thụ động bền vững từ Facebook, TikTok và Shopee bằng sức mạng tối đa của trí tuệ nhân tạo AI, dành cho cả người mới bắt đầu.
            </p>

            {/* Check Benefits Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto pt-4 text-left justify-items-stretch">
              {[
                'Không cần vốn nhập hàng sẵn',
                'Không cần nhân sự vận hành phức tạp',
                'Phù hợp hoàn hảo cho người mới bắt đầu',
                'Giáo trình bài bản chi tiết từ A - Z'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 bg-white/50 backdrop-blur-sm p-3 rounded-xl border border-neutral-100/50 shadow-sm">
                  <CheckCircle className="w-5 h-5 text-brand-primary flex-shrink-0" />
                  <span className="text-sm font-semibold text-neutral-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Problem statement */}
      <section id="problems" className="py-16 lg:py-24 bg-white border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-red-500 bg-red-50 px-3 py-1 rounded-full">
              SỰ THẬT PHŨ PHÀNG
            </span>
            <h2 className="font-display font-black text-3xl lg:text-4xl text-brand-dark tracking-tight">
              Bạn Có Đang Gặp Những Vấn Đề Này?
            </h2>
            <p className="text-sm lg:text-base text-neutral-500">
              Có đến 95% người mới tham gia tiếp thị liên kết thất bại ngay từ tháng đầu vì chọn sai phương thức.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Problem card 1 */}
            <div className="glass-card p-8 lg:p-10 rounded-3xl flex flex-col items-center text-center hover:-translate-y-1.5 transition-all duration-300 relative bg-neutral-50/50">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
                <Compass className="w-8 h-8 text-red-500" />
              </div>
              <h3 className="font-display text-lg lg:text-xl font-bold text-neutral-900 mb-3">Bế Tắc Điểm Xuất Phát</h3>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
                Không biết bắt đầu từ đâu giữa "ma trận" kiến thức và hàng nghìn khóa học rác trên internet.
              </p>
            </div>

            {/* Problem card 2 */}
            <div className="glass-card p-8 lg:p-10 rounded-3xl flex flex-col items-center text-center hover:-translate-y-1.5 transition-all duration-300 relative bg-neutral-50/50 border-t-red-500 border-t-4">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
                <HelpCircle className="w-8 h-8 text-brand-secondary" />
              </div>
              <h3 className="font-display text-lg lg:text-xl font-bold text-neutral-900 mb-3">Lựa Chọn Sản Phẩm</h3>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
                Không có định hướng rõ ràng về thị trường mục tiêu, không biết sản phẩm nào mang lại hoa hồng thực chất.
              </p>
            </div>

            {/* Problem card 3 */}
            <div className="glass-card p-8 lg:p-10 rounded-3xl flex flex-col items-center text-center hover:-translate-y-1.5 transition-all duration-300 relative bg-neutral-50/50">
              <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
                <Users className="w-8 h-8 text-red-400" />
              </div>
              <h3 className="font-display text-lg lg:text-xl font-bold text-neutral-900 mb-3">Thiếu Lượng Truy Cập</h3>
              <p className="text-sm text-neutral-500 leading-relaxed max-w-xs">
                Kênh TikTok, Facebook dựng lên không ai thèm click, view nghẹt 200 lượt xem làm nản chí.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Section 2: Curriculum Showcase */}
      <section id="curriculum" className="py-16 lg:py-24 bg-brand-bg relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-blue-50 px-3 py-1 rounded-full">
              GIÁO TRÌNH THỰC CHIẾN CHUYÊN SÂU
            </span>
            <h2 className="font-display font-black text-3xl lg:text-4xl text-brand-dark tracking-tight">
              Bạn Sẽ Được Học Những Gì?
            </h2>
            <div className="w-16 h-1 bg-brand-primary mx-auto rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            
            {/* Segment 1: Facebook */}
            <div className="bg-white rounded-[2rem] p-3 shadow-lg border border-neutral-100 hover:scale-[1.02] hover:shadow-xl transition-all duration-300">
              <div className="overflow-hidden rounded-[1.6rem] bg-neutral-100">
                <img 
                  alt="Facebook Ads Training Curriculum Graphic" 
                  className="w-full h-auto block" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA09MwPbJia_01BaK1QBVmiIfIBP0yHi_TPNMg8xhqzSgWEqyZdMJOLkTI_rTDMzLvwtDYiqyf__65CEzsyUf1dCyL7w_oeQQpGAcEyV5yEhEAJxRztL9Xp8JIh8oWFCgvFUpz78kKx0KkyohMCU_M1pD2pDQ2rUMGYrQXhqr9h2o23u92Td4q_1MA6dHrmntmXpXl5rWJEIz63J8-tecUvfMRjdyPEAKH9fuXYA5cyDcFj7tLJzmZRT05f51t8dy-pjCiEZJ7DmSQ"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Segment 2: TikTok */}
            <div className="bg-white rounded-[2rem] p-3 shadow-lg border border-neutral-100 hover:scale-[1.02] hover:shadow-xl transition-all duration-300">
              <div className="overflow-hidden rounded-[1.6rem] bg-neutral-100">
                <img 
                  alt="TikTok Ads and Video Training Curriculum Graphic" 
                  className="w-full h-auto block" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9ZTZm0VLLHlD_vsolwBrWIyOaiWAzH7IdVGG-93I9g5BcNNhMWbjJYqkShZCnVo7BXDMhpbnQVDeJHh4pGBvM9hqXD2Rf1Phb8FawHjrBkqxp0Pz12sMFh-x1qusOV9u5opgPgZrQIGNf3C6mCr4ybonKHXXJh3XJAktXx5Ge4-T_NnRYYtC8FfZbUexF62tKrROBqkd4D2cLGPSMf86V-GM5EDfPfSgLG6Vrff6fTaAgddva35h-J9OjM4vQohyjnkDGeAEQadc"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Segment 3: Shopee */}
            <div className="bg-white rounded-[2rem] p-3 shadow-lg border border-neutral-100 hover:scale-[1.02] hover:shadow-xl transition-all duration-300">
              <div className="overflow-hidden rounded-[1.6rem] bg-neutral-100">
                <img 
                  alt="Shopee Affiliate Training Curriculum Graphic" 
                  className="w-full h-auto block" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHymFg0VGSMZt20AFHUHKrLHt01d89VzALyR1YVcitaPinIuo7IRwjtTE1fRVhDlPC5ovkKeRkkTSyRsADeLIxTfSrTY_2y0aV7IunImJs4uHkwritFIpz2vtdtjoAOQBaX-BH7_1rtZ9VH61DYRKSXW4LaykPt4WNXtUcYCIz-Yre304gdi25UcBrC6uq9h_GRahmmMTN1NJ-ax2hPzKwleijBPidfpcq2kYlXylh52OvP4ulG1GeaeqmeENvOFYwcOWvlvjmiJI"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

          </div>
        </div>
      </section>



      {/* Section 3: Roadmap (Success steps 1-4) */}
      <section id="roadmap" className="py-16 lg:py-24 bg-gradient-to-br from-brand-dark via-[#081e35] to-black text-white relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,97,255,0.15),transparent_40%)]"></div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-20">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-primary">LỘ TRÌNH ĐÀO TẠO BÀI BẢN</span>
            <h2 className="font-display font-black text-3xl lg:text-4xl text-white tracking-tight">
              Lộ Trình 4 Bước Thắng Lợi Cùng Affiliate AI
            </h2>
            <p className="text-neutral-400 text-sm max-w-md mx-auto">
              Quy trình khép kín giúp bạn dễ dàng nâng cao hiệu suất làm việc bền vững, không đi đường vòng.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Step 1 */}
            <div className="text-center space-y-6 relative group">
              <div className="w-20 h-20 rounded-2xl bg-white/10 text-white border border-white/20 flex items-center justify-center mx-auto text-3xl font-black shadow-lg group-hover:scale-105 group-hover:bg-white group-hover:text-brand-dark transition-all duration-300">
                1
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold">Chọn đúng ngách</h3>
                <p className="text-xs lg:text-sm text-neutral-400 leading-relaxed px-4">
                  Xác định ngách sinh hoạt phù hợp với đam mê của bạn và dung lượng thị trường lớn có mức chia sẻ hoa hồng cực tốt.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="text-center space-y-6 relative group">
              <div className="w-20 h-20 rounded-2xl bg-white/10 text-white border border-white/20 flex items-center justify-center mx-auto text-3xl font-black shadow-lg group-hover:scale-105 group-hover:bg-white group-hover:text-brand-dark transition-all duration-300">
                2
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold">Xây dựng kênh</h3>
                <p className="text-xs lg:text-sm text-neutral-400 leading-relaxed px-4">
                  Thiết kế cấu trúc tối ưu trang cá nhân, sản xuất chuỗi nội dung giá trị để gom thu hút cộng đồng lớn trung thành.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="text-center space-y-6 relative group">
              <div className="w-20 h-20 rounded-2xl bg-white/10 text-white border border-white/20 flex items-center justify-center mx-auto text-3xl font-black shadow-lg group-hover:scale-105 group-hover:bg-white group-hover:text-brand-dark transition-all duration-300">
                3
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold">Tận Dụng AI Toàn Diện</h3>
                <p className="text-xs lg:text-sm text-neutral-400 leading-relaxed px-4">
                  Ứng dụng AI biên soạn hàng chục kịch bản cuốn hút chỉ trong 10 giây và sử dụng giọng đọc tự nhiên rút ngắn thời gian edit.
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="text-center space-y-6 relative group">
              <div className="w-20 h-20 bg-brand-secondary text-white flex items-center justify-center mx-auto text-3xl font-black shadow-lg rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-orange-500/30">
                4
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-brand-secondary">Gặt hái thu nhập</h3>
                <p className="text-xs lg:text-sm text-neutral-400 leading-relaxed px-4">
                  Cài đặt phễu tự động hóa để gặt hái dòng hoa hồng thụ động liên kết ngay cả khi đang nghỉ ngơi.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 4: VIP Bonuses */}
      <section id="bonuses" className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary bg-indigo-50 px-3 py-1 rounded-full">
              ĐẶC QUYỀN ĐỘC KHÁNH VIP HỌC VIÊN
            </span>
            <h2 className="font-display font-black text-3xl lg:text-4xl text-brand-dark tracking-tight">
              Những Giá Trị Độc Quyền Đồng Hành
            </h2>
            <div className="w-16 h-1 bg-brand-primary mx-auto rounded-full mt-2"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Bonus Box 1 */}
            <div className="flex items-start gap-5 p-6 lg:p-8 bg-neutral-50/70 border border-neutral-100 rounded-2xl hover:shadow-md transition-shadow">
              <div className="p-4 bg-brand-primary/10 text-brand-primary rounded-xl flex-shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base lg:text-lg font-bold text-neutral-900">Ebook Tài liệu Affiliate Marketing đỉnh cao</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  Tổng hợp danh mục hơn 100 ngách tiềm năng nhất hiện nay tại thị trường Việt Nam cùng tệp sản phẩm bán chạy nhất.
                </p>
              </div>
            </div>

            {/* Bonus Box 2 */}
            <div className="flex items-start gap-5 p-6 lg:p-8 bg-neutral-50/70 border border-neutral-100 rounded-2xl hover:shadow-md transition-shadow">
              <div className="p-4 bg-brand-primary/10 text-brand-primary rounded-xl flex-shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base lg:text-lg font-bold text-neutral-900">Bộ Prompt AI Marketing Độc Đắc</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  Trọn bộ hàng trăm câu lệnh tối ưu chi tiết gửi đến ChatGPT, Gemini giúp tạo ngay 50 kịch bản video ngắn cực chất.
                </p>
              </div>
            </div>

            {/* Bonus Box 3 */}
            <div className="flex items-start gap-5 p-6 lg:p-8 bg-neutral-50/70 border border-neutral-100 rounded-2xl hover:shadow-md transition-shadow">
              <div className="p-4 bg-brand-primary/10 text-brand-primary rounded-xl flex-shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base lg:text-lg font-bold text-neutral-900">Cộng đồng Hỗ Trợ Kỹ Thuật 24/7</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  Nhóm trao đổi thảo luận chuyên sâu trực tiếp giữa giảng viên và hàng ngàn thành viên giàu kinh nghiệm hỗ trợ vượt rào.
                </p>
              </div>
            </div>

            {/* Bonus Box 4 */}
            <div className="flex items-start gap-5 p-6 lg:p-8 bg-neutral-50/70 border border-neutral-100 rounded-2xl hover:shadow-md transition-shadow">
              <div className="p-4 bg-brand-primary/10 text-brand-primary rounded-xl flex-shrink-0">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display text-base lg:text-lg font-bold text-neutral-900">Cập Nhật Thuật Toán Trọn Đời</h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  Mọi kiến thức đổi mới cốt lõi của Shopee, TikTok Shop khi siết chặt thuật toán đều được dạy nâng cấp hoàn toàn miễn phí.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Zalo community Invitation Section */}
      <section id="community" className="py-16 lg:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Zalo Info */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h2 className="font-display font-black text-3xl lg:text-4xl text-brand-dark tracking-tight leading-snug">
                Tham Gia Nhóm Zalo Học Tập Miễn Phí
              </h2>
              <p className="font-sans text-sm lg:text-base text-neutral-600 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Lớp học đồng lòng! Hãy tham gia học cùng hơn <span className="text-brand-primary font-black text-lg">2.000+ thành viên</span> đầy nhiệt huyết khác để cùng chia sẻ kinh nghiệm, nhận file tài liệu ghim và lộ trình thực chiến tốt nhất.
              </p>

              {/* Box Info checklist */}
              <div className="p-6 bg-brand-primary/5 rounded-3xl border-l-4 border-brand-primary text-left space-y-3 shadow-inner">
                <div className="flex gap-3 items-center">
                  <div className="w-5 h-5 bg-brand-primary text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">✓</div>
                  <span className="text-xs lg:text-sm font-semibold text-neutral-700">Nhập lịch nhận sớm nhất mã Zoom chia sẻ trực tiếp kiến thức hàng tuần</span>
                </div>
                <div className="flex gap-3 items-center">
                  <div className="w-5 h-5 bg-brand-primary text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">✓</div>
                  <span className="text-xs lg:text-sm font-semibold text-neutral-700">Link tải miễn phí 100% tài liệu, tool cấu kịch bản ghim đầu mục</span>
                </div>
              </div>

              {/* Direct Invitation Action triggers */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-2 justify-center lg:justify-start">
                <a 
                  href="https://zalo.me/g/apmxbiexpcojzac4ts1d" 
                  target="_blank" 
                  rel="noreferrer"
                  className="w-full sm:w-auto bg-brand-primary hover:bg-brand-primary/95 text-white font-black px-8 py-4 rounded-2xl block text-center shadow-lg transition-transform hover:scale-103 cursor-pointer active:scale-95 text-sm uppercase"
                >
                  TRUY CẬP NHÓM ZALO
                </a>
                <span className="text-xs text-neutral-500 font-semibold">hoặc quét mã QR trực diện bên cạnh 👇</span>
              </div>
            </div>

            {/* Zalo QR visualization card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="p-6 bg-white rounded-[2.5rem] shadow-2xl border border-neutral-100 max-w-xs relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-blue-500 rounded-[2.5rem] opacity-20 blur-sm -z-10 group-hover:opacity-40 transition-opacity"></div>
                <img 
                  alt="Zalo Invite QR Code" 
                  className="w-full h-auto rounded-3xl block" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDueUCgiZF-cS5-4ZM4OqNxEa1dlyDxlXdD4azlzLg9z4rQrib2lDEr4274j5aeP_LIJuhXAcXaHYHtSFHDjzowlCUpVfgcPaXmoUrJZf58QZwKdHFWIUimS9hV-mDHXzWRrOM7KEkFC130HIkShoBKEbG5CKoE6iNOGaFmJAMgLJ_PyJurBoewfim9ywclGUUsbt7nlVBxDybvISmKd8jApS_8d9UMYGQ7P_zwPcwS2y98eyDk6QnyjnFji0uTPNCzNwUyM849LoA"
                  referrerPolicy="no-referrer"
                />
                <div className="text-center mt-5">
                  <p className="text-xs font-bold text-neutral-600 tracking-tight">Quét mã để gia nhập cộng đồng ngay!</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main footer layout */}
      <footer className="bg-brand-dark text-white py-12 lg:py-16 border-t border-neutral-850">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          
          <div className="space-y-3 text-center md:text-left">
            <span className="font-display font-black text-lg lg:text-xl text-white tracking-widest uppercase">
              Affiliate Marketing &amp; AI
            </span>
            <p className="text-neutral-400 text-xs lg:text-sm max-w-sm leading-relaxed">
              Trang thông tin hỗ trợ vận hành tự động hóa hệ thống bán hàng đa sàn đỉnh cao kết hợp trí tuệ nhân tạo.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end gap-3">
            <a 
              href="mailto:baoanh113@gmail.com" 
              className="text-brand-secondary hover:underline transition-all font-bold text-sm lg:text-base"
            >
              baoanh113@gmail.com
            </a>
            
            <div className="flex gap-6 mt-2 text-xs text-neutral-400 font-semibold">
              <button onClick={() => window.print()} className="hover:text-white transition-colors cursor-pointer">Bảo mẫu lớp</button>
              <button onClick={() => scrollToId('hero')} className="hover:text-white transition-colors cursor-pointer">Điều khoản chính</button>
            </div>
            
            <p className="text-[11px] text-neutral-500 mt-4">
              © 2026 AI Affiliate Academy. All rights reserved. Registered under AI Educational Systems.
            </p>
          </div>
        </div>
      </footer>

      {/* Dedicated Global Masterclass registration modal popup popup */}
      <RegistrationModal 
        isOpen={isRegisterOpen} 
        onClose={() => setIsRegisterOpen(false)} 
      />

    </div>
  );
}
