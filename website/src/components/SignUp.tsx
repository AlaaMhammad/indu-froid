import { useState } from 'react';
import { User } from '../AppContent';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Logo } from './Logo';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }

    if (!agreedToTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };

    onSignUp(newUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        <button
          onClick={onBack}
          className="mb-6 text-gray-700 hover:text-gray-900 flex items-center gap-2 transition-colors bg-white rounded-xl px-4 py-2 shadow-md font-medium"
        >
          <ChevronRight className="w-5 h-5" />
          <span>رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <Logo size="xl" showName={true} showVersion={false} className="text-gray-900" />
          </div>
          <h1 className="text-2xl text-gray-900 mb-1 font-bold">إنشاء حساب جديد</h1>
          <p className="text-sm text-gray-600 font-medium">ابدأ رحلتك معنا</p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">الاسم الكامل</label>
              <div className="relative">
                <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#4a3c15] focus:ring-2 focus:ring-[#4a3c15]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="أحمد محمد"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#4a3c15] focus:ring-2 focus:ring-[#4a3c15]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="example@inconentreprisesetservicesgeneral.shop"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pr-11 pl-11 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#4a3c15] focus:ring-2 focus:ring-[#4a3c15]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-900 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">تأكيد كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#4a3c15] focus:ring-2 focus:ring-[#4a3c15]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="••••••"
                  required
                />
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start gap-3 p-4 bg-gradient-to-br from-[#4a3c15]/10 via-[#264a15]/10 to-[#cc643b]/10 rounded-xl border border-[#4a3c15]/20">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-gray-300 text-[#4a3c15] focus:ring-[#4a3c15]"
              />
              <label htmlFor="terms" className="text-sm text-gray-800 cursor-pointer font-medium">
                أوافق على{' '}
                <button type="button" onClick={onTerms} className="text-[#4a3c15] hover:underline font-bold">
                  الشروط والأحكام
                </button>
                {' '}و{' '}
                <button type="button" onClick={onPrivacy} className="text-[#4a3c15] hover:underline font-bold">
                  سياسة الخصوصية
                </button>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#4a3c15] via-[#264a15] to-[#cc643b] text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
            >
              إنشاء الحساب
            </button>
          </form>
        </div>

        {/* Sign In Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            لديك حساب بالفعل؟{' '}
            <button
              onClick={onBack}
              className="text-[#4a3c15] font-bold hover:text-[#cc643b] transition-colors"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}