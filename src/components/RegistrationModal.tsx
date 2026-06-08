/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { FormEvent, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, User, Compass, CheckCircle, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { UserRegistration } from '../types';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [formData, setFormData] = useState<UserRegistration>({
    fullName: '',
    email: '',
    phone: '',
    experience: 'Chưa biết gì - Newbie hoàn toàn',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [complete, setComplete] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setComplete(true);
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-dark cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl border border-neutral-100 z-10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!complete ? (
              <form onSubmit={handleSubmit} className="p-6 lg:p-8 space-y-5">
                <div className="text-center space-y-1.5 pb-2">
                  <div className="inline-block px-3 py-1 bg-brand-primary/10 text-brand-primary text-xs font-bold rounded-full mb-1">
                    ĐĂNG KÝ MIỄN PHÍ HÔM NAY COUTURE
                  </div>
                  <h3 className="font-display text-xl lg:text-2xl font-black text-brand-dark">
                    Gia Nhập Lớp Học Masterclass
                  </h3>
                  <p className="text-sm text-neutral-500">
                    Bắt đầu xây dựng hệ thống thu nhập thụ động cùng sức mạnh siêu tốc từ AI
                  </p>
                </div>

                {/* Full name input */}
                <div className="space-y-1">
                  <label htmlFor="reg-name" className="block text-xs font-bold text-neutral-600 uppercase tracking-wide">
                    Họ và Tên Của Bạn
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      id="reg-name"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Nguyễn Văn A..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    />
                  </div>
                </div>

                {/* Email address input */}
                <div className="space-y-1">
                  <label htmlFor="reg-email" className="block text-xs font-bold text-neutral-600 uppercase tracking-wide">
                    Địa Chỉ Email Nhận Tài Liệu
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      id="reg-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="viethoc@gmail.com..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    />
                  </div>
                </div>

                {/* Phone number input */}
                <div className="space-y-1">
                  <label htmlFor="reg-phone" className="block text-xs font-bold text-neutral-600 uppercase tracking-wide">
                    Số Điện Thoại Zalo Xác Nhận
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      id="reg-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="09xx.xxx.xxx..."
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary"
                    />
                  </div>
                </div>

                {/* Experience select */}
                <div className="space-y-1">
                  <label htmlFor="reg-exp" className="block text-xs font-bold text-neutral-600 uppercase tracking-wide">
                    Kinh Nghiệm Affiliate Tròn Trịav
                  </label>
                  <div className="relative">
                    <Compass className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <select
                      id="reg-exp"
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary bg-white appearance-none"
                    >
                      <option value="Chưa biết gì - Newbie hoàn toàn">Chưa biết gì - Newbie hoàn toàn</option>
                      <option value="Đã từng làm nhưng chưa có hoa hồng tốt">Đã từng làm nhưng chưa có hoa hồng tốt</option>
                      <option value="Đã có doanh số trung bình hàng tháng">Đã có doanh số trung bình hàng tháng</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-brand-secondary hover:bg-brand-secondary/90 text-white font-bold py-3.5 rounded-xl transition-all shadow-md cursor-pointer disabled:opacity-50 mt-2 text-sm"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2 text-sm justify-center">
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Đóng gói thông tin nộp bài...
                    </span>
                  ) : (
                    <>
                      Đăng Ký Khóa Học Miễn Phí Ngay
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>

                <p className="text-[10px] text-neutral-400 text-center leading-normal">
                  * Chúng tôi tôn trọng bảo mật của bạn. Không spam cuộc gọi. Mọi kịch bản sẽ gửi tới hòm thư cá nhân của bạn ngay sau khi bắt đầu.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-8 text-center space-y-6"
              >
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-display text-xl font-bold text-neutral-900">Đăng Ký Thành Công!</h4>
                  <p className="text-sm text-neutral-500">
                    Chào mừng học viên <span className="text-brand-primary font-bold">{formData.fullName}</span> dấn thân vào con đường hái quả ngọt bằng AI.
                  </p>
                </div>

                <div className="p-4 bg-brand-primary/5 rounded-2xl border border-brand-primary/10 text-left space-y-3">
                  <div className="flex items-center gap-2 pb-2 border-b border-neutral-100">
                    <ShieldCheck className="w-4.5 h-4.5 text-brand-primary" />
                    <span className="text-xs font-bold text-brand-dark uppercase tracking-wide">Xác Nhận Giữ Chỗ VIP</span>
                  </div>
                  <div className="text-xs text-neutral-600 space-y-1 font-sans">
                    <p>• <strong>Họ tên:</strong> {formData.fullName}</p>
                    <p>• <strong>Hòm thư nhận quà:</strong> {formData.email}</p>
                    <p>• <strong>Giáo trình chính:</strong> Sẽ lập tức chuyển phát vào email tối nay.</p>
                  </div>
                </div>

                <div className="bg-amber-50 rounded-xl p-4 text-xs text-amber-900 border border-amber-200 font-medium">
                  Hãy kiểm tra cả hòm thư rác (Spam) phòng trường hợp email hệ thống bị chuyển đi nhầm nhé!
                </div>

                <button
                  onClick={onClose}
                  className="w-full inline-flex items-center justify-center bg-brand-dark text-white font-bold py-3 rounded-xl hover:bg-neutral-800 transition-all text-sm cursor-pointer"
                >
                  Xong, Tiếp tục học thử!
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
