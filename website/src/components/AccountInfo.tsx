import { ArrowRight, User, Mail, Phone, MapPin, Calendar, Edit2, Save, X } from 'lucide-react';
import { useState } from 'react';
import { User as UserType } from '../AppContent';

interface AccountInfoProps {
  user: UserType;
  onBack: () => void;
  onUpdateUser: (user: UserType) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState(user);

  const handleSave = () => {
    onUpdateUser(editedUser);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] text-white p-6 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={onBack}
                className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold">معلومات الحساب</h1>
                <p className="text-white/90 text-sm">إدارة بياناتك الشخصية</p>
              </div>
            </div>
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <Edit2 className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="px-4 -mt-12 mb-6 relative z-10 flex justify-center">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white">
            {editedUser.photoURL ? (
              <img src={editedUser.photoURL} alt={editedUser.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#630ddb] to-[#db0d44] flex items-center justify-center">
                <User className="w-12 h-12 text-white" />
              </div>
            )}
          </div>
          {isEditing && (
            <button className="absolute bottom-0 left-0 w-8 h-8 bg-gradient-to-r from-[#630ddb] to-[#db0d44] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <Edit2 className="w-4 h-4 text-white" />
            </button>
          )}
        </div>
      </div>

      {/* Account Information Form */}
      <div className="px-4 space-y-4">
        {/* Full Name */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#630ddb]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-xl flex items-center justify-center flex-shrink-0">
              <User className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 text-sm mb-2">الاسم الكامل</label>
              {isEditing ? (
                <input
                  type="text"
                  value={editedUser.name}
                  onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all"
                  placeholder="أدخل اسمك الكامل"
                />
              ) : (
                <p className="text-gray-900 font-bold text-lg">{user.name}</p>
              )}
            </div>
          </div>
        </div>

        {/* Email */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#8b5cf6]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#8b5cf6] to-[#a855f7] rounded-xl flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 text-sm mb-2">البريد الإلكتروني</label>
              {isEditing ? (
                <input
                  type="email"
                  value={editedUser.email}
                  onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all"
                  placeholder="example@indufroid.site"
                />
              ) : (
                <p className="text-gray-900 font-bold">{user.email}</p>
              )}
              {!isEditing && (
                <p className="text-green-600 text-xs mt-1 flex items-center gap-1">
                  <span>✓</span> تم التحقق
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Phone Number */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#a855f7]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#a855f7] to-[#c084fc] rounded-xl flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 text-sm mb-2">رقم الهاتف</label>
              {isEditing ? (
                <input
                  type="tel"
                  placeholder="+966 XX XXX XXXX"
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all"
                  dir="ltr"
                />
              ) : (
                <p className="text-gray-900 font-bold" dir="ltr">+966 XX XXX XXXX</p>
              )}
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#c084fc]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#c084fc] to-[#db0d44] rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 text-sm mb-2">العنوان</label>
              {isEditing ? (
                <textarea
                  placeholder="المدينة، الحي، الشارع..."
                  rows={3}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all resize-none"
                />
              ) : (
                <p className="text-gray-900 font-bold">
                  الرياض، المملكة العربية السعودية
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Member Since */}
        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#db0d44]">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#db0d44] to-[#ec4899] rounded-xl flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <label className="block text-gray-600 text-sm mb-2">عضو منذ</label>
              <p className="text-gray-900 font-bold">يناير 2026</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className="flex gap-3 pt-2">
            <button
              onClick={handleCancel}
              className="flex-1 py-3.5 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
            >
              <X className="w-5 h-5" />
              إلغاء
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3.5 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              حفظ التغييرات
            </button>
          </div>
        )}

        {/* Account Stats */}
        <div className="bg-gradient-to-r from-[#630ddb] to-[#db0d44] rounded-2xl p-6 shadow-lg text-white">
          <h3 className="font-bold mb-4 text-lg">📊 إحصائيات الحساب</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">6</div>
              <div className="text-xs text-white/80">حجوزات</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">4</div>
              <div className="text-xs text-white/80">مكتملة</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold mb-1">4.9</div>
              <div className="text-xs text-white/80">تقييم</div>
            </div>
          </div>
        </div>

        {/* Account Actions */}
        <div className="space-y-3">
          <button className="w-full py-4 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all text-right pr-5">
            🔒 تغيير كلمة المرور
          </button>
          <button className="w-full py-4 bg-white border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all text-right pr-5">
            🔔 إعدادات الإشعارات
          </button>
        </div>

        {/* Info Box */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
          <p className="text-xs text-gray-600 leading-relaxed">
            💡 <strong>ملاحظة:</strong> تأكد من تحديث بياناتك بانتظام لضمان تواصل أفضل وخدمة محسنة. جميع معلوماتك محمية وفقاً لسياسة الخصوصية الخاصة بنا.
          </p>
        </div>
      </div>
    </div>
  );
}