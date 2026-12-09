import { ArrowRight, Building2 } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
                📄 الشروط والأحكام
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
                مرحباً بك في INDU FROID. باستخدامك لخدماتنا في تجهيز الشقق للإيجار السريع، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية قبل استخدام خدماتنا.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                1. قبول الشروط
              </h2>
              <div className="space-y-2 text-sm">
                <p>
                  باستخدام تطبيق INDU FROID وخدماته، فإنك:
                </p>
                <ul className="space-y-2 mr-4">
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>توافق على جميع الشروط والأحكام المذكورة هنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>تلتزم بسياسة الخصوصية الخاصة بنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#630ddb] mt-1">•</span>
                    <span>تؤكد أنك بالغ قانونياً وقادر على الدخول في عقود ملزمة</span>
                  </li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                2. الخدمات المقدمة
              </h2>
              <div className="space-y-3 text-sm">
                <p>نوفر خدمات تجهيز الشقق التالية:</p>
                
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <span>🏠</span>
                      <span><strong>شقة استوديو:</strong> تجهيز كامل للاستوديو</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>🛋️</span>
                      <span><strong>غرفة وصالة:</strong> أثاث عصري متكامل</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>🏘️</span>
                      <span><strong>غرفتين وصالة:</strong> تجهيز شامل للعائلات</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>🏢</span>
                      <span><strong>ثلاث غرف وصالة:</strong> للعائلات الكبيرة</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span>✨</span>
                      <span><strong>شقة فاخرة VIP:</strong> تجهيز راقي ومميز</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                3. الحجز والدفع
              </h2>
              <ul className="space-y-2 text-sm mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>يتم تأكيد الحجز بعد استلام الدفعة المقدمة (30% من القيمة الإجمالية)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>الأسعار المعروضة شاملة الضريبة والتوصيل والتركيب</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>يتم سداد المبلغ المتبقي عند اكتمال التجهيز</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>نقبل الدفع نقداً أو عبر التحويل البنكي</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>إمكانية الدفع على دفعات مريحة (للطلبات فوق 10,000 ر.س)</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                4. الإلغاء والاسترجاع
              </h2>
              <div className="space-y-3 text-sm">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                  <h3 className="font-bold text-gray-900 mb-2">سياسة الإلغاء:</h3>
                  <ul className="space-y-2 mr-4">
                    <li>• إلغاء قبل 48 ساعة: استرجاع كامل للمبلغ</li>
                    <li>• إلغاء قبل 24 ساعة: استرجاع 50% من المبلغ</li>
                    <li>• إلغاء في نفس اليوم: لا يوجد استرجاع</li>
                    <li>• بعد بدء التجهيز: لا يمكن الإلغاء</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                5. الضمان والصيانة
              </h2>
              <ul className="space-y-2 text-sm mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>ضمان سنة واحدة على جميع الأثاث والأجهزة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>صيانة دورية مجانية خلال فترة الضمان</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>استبدال القطع التالفة (حسب شروط الضمان)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>الضمان لا يشمل الأضرار الناتجة عن سوء الاستخدام</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                6. مسؤوليات العميل
              </h2>
              <ul className="space-y-2 text-sm mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>توفير معلومات دقيقة وكاملة عن الشقة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>السماح بالوصول للشقة في المواعيد المحددة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>التأكد من جاهزية الشقة (كهرباء، مياه، نظافة أولية)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#630ddb] mt-1">•</span>
                  <span>معاينة العمل المنجز والإبلاغ عن أي ملاحظات فوراً</span>
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                7. حدود المسؤولية
              </h2>
              <p className="text-sm mb-2">
                INDU FROID غير مسؤولة عن:
              </p>
              <ul className="space-y-2 text-sm mr-4">
                <li>• التأخير الناتج عن ظروف خارجة عن إرادتنا (قوة قاهرة)</li>
                <li>• الأضرار في البنية التحتية للشقة قبل التجهيز</li>
                <li>• فقدان أو تلف ممتلكات العميل الشخصية</li>
                <li>• عدم مطابقة التوقعات غير المذكورة في العقد</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                8. حقوق الملكية الفكرية
              </h2>
              <p className="text-sm">
                جميع المحتويات والتصاميم والشعارات والعلامات التجارية في تطبيق INDU FROID محمية بحقوق الملكية الفكرية ولا يجوز استخدامها دون إذن كتابي مسبق.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                9. التعديلات على الشروط
              </h2>
              <p className="text-sm">
                نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إخطارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق. استمرار استخدامك للخدمة بعد التعديلات يعني موافقتك على الشروط الجديدة.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                10. القانون الواجب التطبيق
              </h2>
              <p className="text-sm">
                تخضع هذه الشروط والأحكام لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن استخدام الخدمة سيتم حله وفقاً للق��انين المحلية.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
                11. حل النزاعات
              </h2>
              <p className="text-sm mb-2">
                في حالة وجود أي نزاع:
              </p>
              <ul className="space-y-2 text-sm mr-4">
                <li>1. محاولة الحل الودي عبر التواصل المباشر مع خدمة العملاء</li>
                <li>2. اللجوء إلى الوساطة إذا لزم الأمر</li>
                <li>3. التحكيم أو المحاكم المختصة كحل أخير</li>
              </ul>
            </section>

            <section className="bg-gradient-to-r from-[#630ddb] to-[#db0d44] rounded-xl p-5 text-white">
              <h2 className="font-bold mb-3 flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                تواصل معنا
              </h2>
              <p className="text-sm mb-3">
                لأي استفسارات حول الشروط والأحكام:
              </p>
              <div className="space-y-2 text-sm">
                <p>📧 البريد الإلكتروني: support@indufroid.site</p>
                <p>🌐 الموقع: http://indufroid.site/</p>
                <p>📱 خدمة العملاء: متاحة من 8 ص إلى 8 م</p>
              </div>
            </section>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
              <p className="text-xs text-gray-600 text-center">
                بالضغط على "موافق" أو باستخدام خدماتنا، فإنك تقر بأنك قرأت وفهمت ووافقت على هذه الشروط والأحكام.
              </p>
            </div>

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
