import { ArrowRight, User as UserIcon, Mail, Phone, MapPin, Edit2, Building2, Sparkles } from 'lucide-react';
import { User } from '../AppContent';

interface ProfileProps {
  user: User;
  onBack: () => void;
  onLogout: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onBack, onLogout, onAccountInfo, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-24" dir="rtl">
      {/* Header with Profile Info */}
      <div className="bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] text-white p-6 rounded-b-3xl shadow-xl relative overflow-hidden pb-20">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <UserIcon className="w-5 h-5" />
              حسابي
            </h1>
            <div className="w-10"></div>
          </div>

          {/* Profile Card */}
          <div className="flex flex-col items-center">
            <div className="relative mb-4">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#630ddb] to-[#db0d44] flex items-center justify-center">
                    <UserIcon className="w-12 h-12 text-white" />
                  </div>
                )}
              </div>
              <button className="absolute bottom-0 left-0 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <Edit2 className="w-4 h-4 text-[#630ddb]" />
              </button>
            </div>
            <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
            <p className="text-white/80 text-sm flex items-center gap-2">
              <Mail className="w-4 h-4" />
              {user.email}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="px-4 -mt-12 mb-6 relative z-10">
        <div className="bg-white rounded-2xl p-5 shadow-xl border-r-4 border-[#630ddb]">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-xl flex items-center justify-center mx-auto mb-2">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">6</div>
              <div className="text-xs text-gray-600">حجز كامل</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#a855f7] to-[#c084fc] rounded-xl flex items-center justify-center mx-auto mb-2">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-gray-900">4.9</div>
              <div className="text-xs text-gray-600">تقييمك</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#db0d44] to-[#ec4899] rounded-xl flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">🏆</span>
              </div>
              <div className="text-2xl font-bold text-gray-900">VIP</div>
              <div className="text-xs text-gray-600">العضوية</div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 space-y-3">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <button
            onClick={onAccountInfo}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-xl flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-white" />
              </div>
              <div className="text-right">
                <h3 className="text-gray-900 font-bold text-sm">معلومات الحساب</h3>
                <p className="text-gray-600 text-xs">البيانات الشخصية والإعدادات</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 rotate-180" />
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <button
            onClick={onHelp}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#8b5cf6] to-[#a855f7] rounded-xl flex items-center justify-center">
                <span className="text-xl">❓</span>
              </div>
              <div className="text-right">
                <h3 className="text-gray-900 font-bold text-sm">المساعدة والدعم</h3>
                <p className="text-gray-600 text-xs">الأسئلة الشائعة والتواصل</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 rotate-180" />
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <button
            onClick={onPrivacy}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#a855f7] to-[#c084fc] rounded-xl flex items-center justify-center">
                <span className="text-xl">🔒</span>
              </div>
              <div className="text-right">
                <h3 className="text-gray-900 font-bold text-sm">سياسة الخصوصية</h3>
                <p className="text-gray-600 text-xs">كيف نحمي بياناتك</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 rotate-180" />
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <button
            onClick={onTerms}
            className="w-full p-4 flex items-center justify-between hover:bg-gray-50 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#c084fc] to-[#db0d44] rounded-xl flex items-center justify-center">
                <span className="text-xl">📄</span>
              </div>
              <div className="text-right">
                <h3 className="text-gray-900 font-bold text-sm">الشروط والأحكام</h3>
                <p className="text-gray-600 text-xs">شروط استخدام الخدمة</p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 rotate-180" />
          </button>
        </div>
      </div>

      {/* App Info */}
      <div className="px-4 mt-6">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-100">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#630ddb]" />
              <span className="text-gray-900 font-bold text-sm">INDU FROID</span>
            </div>
            <span className="text-xs text-gray-600">الإصدار 1.0.0</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            تجهيز شقق للإيجار السريع - حلول عصرية واحترافية
          </p>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-4 mt-6">
        <button
          onClick={onLogout}
          className="w-full py-4 bg-white border-2 border-red-200 text-red-600 font-bold rounded-xl hover:bg-red-50 hover:border-red-300 transition-all shadow-sm"
        >
          تسجيل الخروج
        </button>
      </div>

      {/* Delete Account Button */}
      <div className="px-4 mt-2">
        <button
          onClick={onDeleteAccount}
          className="w-full py-4 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition-all shadow-sm"
        >
          حذف الحساب
        </button>
      </div>

      {/* Footer */}
      <div className="px-4 mt-6 text-center">
        <p className="text-xs text-gray-400">
          جميع الحقوق محفوظة © 2026 INDU FROID
        </p>
      </div>
    </div>
  );
}