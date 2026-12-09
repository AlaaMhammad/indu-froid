import { ArrowRight, Building2 } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] text-white p-6 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold flex items-center gap-2">
                🔒 سياسة الخصوصية
              </h1>
              <p className="text-white/90 text-sm">آخر تحديث: فبراير 2026</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-r-4 border-[#630ddb]">
          <div className="space-y-6 text-gray-700 leading-relaxed">
            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                مقدمة
              </h2>
              <p className="text-sm">
                نحن في INDU FROID نلتزم بحماية خصوصيتك وبياناتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك عند استخدام خدماتنا لتجهيز الشقق للإيجار السريع.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                المعلومات التي نجمعها
              </h2>
              <div className="space-y-3 text-sm">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                  <h3 className="font-bold text-gray-900 mb-2">المعلومات الشخصية:</h3>
                  <ul className="space-y-1 mr-4">
                    <li>• الاسم الكامل</li>
                    <li>• البريد الإلكتروني</li>
                    <li>• رقم الهاتف</li>
                    <li>• العنوان (عنوان الشقة المراد تجهيزها)</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                  <h3 className="font-bold text-gray-900 mb-2">معلومات الخدمة:</h3>
                  <ul className="space-y-1 mr-4">
                    <li>• نوع الشقة المطلوب تجهيزها</li>
                    <li>• تفاصيل الحجز والمواعيد</li>
                    <li>• التفضيلات والطلبات الخاصة</li>
                    <li>• سجل الحجوزات والمعاملات</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                كيف نستخدم معلوماتك
              </h2>
              <ul className="space-y-2 text-sm mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">✓</span>
                  <span>تقديم وإدارة خدمات تجهيز الشقق</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">✓</span>
                  <span>التواصل معك بخصوص حجوزاتك</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">✓</span>
                  <span>تحسين جودة خدماتنا</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">✓</span>
                  <span>إرسال تحديثات وعروض خاصة (بموافقتك)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">✓</span>
                  <span>معالجة المدفوعات والفواتير</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                حماية البيانات
              </h2>
              <p className="text-sm mb-3">
                نتخذ إجراءات أمنية صارمة لحماية معلوماتك الشخصية:
              </p>
              <ul className="space-y-2 text-sm mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb]">🔐</span>
                  <span>تشفير البيانات أثناء النقل والتخزين</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb]">🔐</span>
                  <span>الوصول المحدود للبيانات فقط للموظفين المصرح لهم</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb]">🔐</span>
                  <span>مراجعة دورية لأنظمة الأمان</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb]">🔐</span>
                  <span>الامتثال لمعايير حماية البيانات الدولية</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                مشاركة المعلومات
              </h2>
              <p className="text-sm mb-3">
                لا نبيع أو نشارك معلوماتك الشخصية مع أطراف ثالثة إلا في الحالات التالية:
              </p>
              <ul className="space-y-2 text-sm mr-4">
                <li>• مع مقدمي الخدمات الضروريين لتنفيذ طلباتك</li>
                <li>• عند الامتثال للمتطلبات القانونية</li>
                <li>• لحماية حقوقنا وسلامة المستخدمين</li>
                <li>• بموافقتك الصريحة</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                حقوقك
              </h2>
              <div className="space-y-2 text-sm">
                <p>لديك الحق في:</p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>الوصول إلى بياناتك الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>تصحيح أو تحديث معلوماتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>طلب حذف حسابك وبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>الاعتراض على معالجة معينة لبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>سحب موافقتك في أي وقت</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                ملفات تعريف الارتباط (Cookies)
              </h2>
              <p className="text-sm">
                نستخدم ملفات تعريف الارتباط لتحسين تجربتك في التطبيق، تذكر تفضيلاتك، وتحليل استخدام الخدمة. يمكنك التحكم في ملفات تعريف الارتباط من خلال إعدادات متصفحك.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                التحديثات على السياسة
              </h2>
              <p className="text-sm">
                قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنخطرك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال إشعار في التطبيق.
              </p>
            </section>

            <section className="bg-gradient-to-r from-[#630ddb] to-[#db0d44] rounded-xl p-5 text-white">
              <h2 className="font-bold mb-3 flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                تواصل معنا
              </h2>
              <p className="text-sm mb-3">
                لأي استفسارات حول سياسة الخصوصية أو ممارسات البيانات:
              </p>
              <div className="space-y-2 text-sm">
                <p>📧 البريد الإلكتروني: privacy@indufroid.site</p>
                <p>🌐 الموقع: http://indufroid.site/</p>
                <p>📱 الهاتف: يتوفر من خلال صفحة المساعدة</p>
              </div>
            </section>

            <div className="text-center text-xs text-gray-500 pt-4 border-t border-gray-200">
              <p>آخر تحديث: فبراير 21، 2026</p>
              <p className="mt-1">INDU FROID © 2026 - جميع الحقوق محفوظة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
