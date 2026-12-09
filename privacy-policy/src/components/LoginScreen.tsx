import { useState } from 'react';
import { Eye, EyeOff, Mail, Lock, ChevronRight, Building2, Sparkles } from 'lucide-react';
import { User } from '../App';
import { Logo } from './Logo';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // في تطبيق حقيقي، هنا ستكون عملية المصادقة
    const user: User = {
      name: email.includes('demo') ? 'مستخدم تجريبي' : 'أحمد السعيد',
      email: email,
      photoURL: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    };
    
    onLogin(user);
  };

  const handleGoogleLogin = () => {
    // محاكاة تسجيل الدخول عبر Google
    const user: User = {
      name: 'أحمد السعيد',
      email: 'ahmed@indufroid.site',
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 flex items-center justify-center p-4 relative overflow-hidden" dir="rtl">
      {/* Animated Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#630ddb]/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#db0d44]/20 to-transparent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="max-w-md w-full my-8 relative z-10">
        {/* Logo Section */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="flex justify-center mb-6">
            <Logo size="xl" showName={true} showVersion={false} className="text-gray-900" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl text-gray-900 flex items-center justify-center gap-2">
              <Building2 className="w-7 h-7 text-[#630ddb]" />
              تجهيز شقق للإيجار السريع
            </h1>
            <p className="text-gray-600 flex items-center justify-center gap-1">
              <Sparkles className="w-4 h-4 text-[#db0d44]" />
              حلول عصرية لتجهيز شقق احترافية
            </p>
          </div>
        </div>

        {/* Login Form */}
        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-gray-100 animate-scale-in">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-gray-900 mb-2 text-sm">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="example@indufroid.site"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-gray-900 mb-2 text-sm">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-11 pl-11 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#630ddb] focus:ring-[#630ddb]"
                />
                <span className="text-gray-700 group-hover:text-gray-900 transition-colors">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-gray-900 hover:text-[#db0d44] transition-colors font-medium"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300 transform shadow-md"
            >
              دخول
            </button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              ليس لديك حساب؟{' '}
              <button
                onClick={onSignUp}
                className="text-[#630ddb] font-bold hover:text-[#db0d44] transition-colors"
              >
                إنشاء حساب جديد
              </button>
            </p>
          </div>

          {/* Demo Account Info */}
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-100">
            <p className="text-xs text-gray-600 text-center mb-2">🎯 للتجربة السريعة:</p>
            <div className="space-y-1 text-xs">
              <p className="text-gray-700 text-center">
                <span className="font-bold text-[#630ddb]">demo@indufroid.site</span>
              </p>
              <p className="text-gray-700 text-center">
                كلمة المرور: <span className="font-bold text-[#db0d44]">demo123</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center space-y-2">
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
            <button
              onClick={onPrivacy}
              className="hover:text-[#630ddb] transition-colors"
            >
              سياسة الخصوصية
            </button>
            <span>•</span>
            <button
              onClick={onTerms}
              className="hover:text-[#630ddb] transition-colors"
            >
              الشروط والأحكام
            </button>
          </div>
          <p className="text-xs text-gray-400">
            جميع الحقوق محفوظة © 2026 INDU FROID
          </p>
        </div>
      </div>
    </div>
  );
}
