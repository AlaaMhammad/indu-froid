import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle } from 'lucide-react';
import { Logo } from './Logo';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white flex items-center justify-center p-4" dir="rtl">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-2xl p-8 shadow-xl text-center border border-gray-100">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-[#4a3c15] via-[#264a15] to-[#cc643b] rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            </div>
            <h2 className="text-2xl text-gray-900 mb-4 font-bold">تم إرسال الرابط!</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد الخاص بك.
            </p>
            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-[#4a3c15] via-[#264a15] to-[#cc643b] text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all"
            >
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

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
          <h1 className="text-2xl text-gray-900 mb-1 font-bold">استعادة كلمة المرور</h1>
          <p className="text-sm text-gray-600 font-medium">سنساعدك على استعادة حسابك</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
          <p className="text-gray-600 mb-6 text-center leading-relaxed">
            أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#4a3c15] focus:ring-2 focus:ring-[#4a3c15]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="example@inconentreprisesetservicesgeneral.shop"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#4a3c15] via-[#264a15] to-[#cc643b] text-white font-bold py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
            >
              إرسال رابط الاستعادة
            </button>
          </form>
        </div>

        {/* Back to Login */}
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            تذكرت كلمة المرور؟{' '}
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
