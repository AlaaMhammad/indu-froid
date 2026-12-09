import { ArrowRight, Phone, Mail, MessageCircle, Clock, MapPin, Building2, HelpCircle } from 'lucide-react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const faqs = [
    {
      question: 'ما هي الخدمات التي تقدمونها؟',
      answer: 'نقدم خدمات تجهيز الشقق الكاملة للإيجار السريع، بما في ذلك الأثاث والأجهزة الكهربائية والديكورات. نوفر باقات متنوعة من الاستوديو إلى الشقق الفاخرة.',
      icon: '🏠'
    },
    {
      question: 'كم يستغرق تجهيز الشقة؟',
      answer: 'تتراوح مدة التجهيز من 3 إلى 7 أيام حسب نوع الشقة وحجمها. الاستوديو يستغرق حوالي 3 أيام، بينما الشقق الفاخرة قد تستغرق أسبوعاً كاملاً.',
      icon: '⏱️'
    },
    {
      question: 'هل الأسعار شاملة التوصيل والتركيب؟',
      answer: 'نعم، جميع الأسعار المعروضة شاملة الضريبة والتوصيل والتركيب والتنسيق. لا توجد رسوم خفية.',
      icon: '💰'
    },
    {
      question: 'هل يمكنني تخصيص الباقة؟',
      answer: 'بالتأكيد! يمكنك اختيار الأثاث والألوان والتصميم حسب تفضيلاتك. فريقنا سيساعدك في إنشاء باقة مخصصة تناسب احتياجاتك.',
      icon: '🎨'
    },
    {
      question: 'ما هي سياسة الضمان؟',
      answer: 'نوفر ضمان سنة كاملة على جميع الأثاث والأجهزة، مع صيانة دورية مجانية خلال فترة الضمان.',
      icon: '✅'
    },
    {
      question: 'هل يمكنني إلغاء الحجز؟',
      answer: 'يمكنك الإلغاء قبل 48 ساعة مع استرجاع كامل. الإلغاء قبل 24 ساعة: استرجاع 50%. لا يوجد استرجاع في نفس اليوم أو بعد بدء التجهيز.',
      icon: '🔄'
    },
    {
      question: 'كيف يتم الدفع؟',
      answer: 'نقبل الدفع نقداً أو عبر التحويل البنكي. تدفع 30% مقدماً لتأكيد الحجز، والباقي عند اكتمال التجهيز. متاح الدفع بالتقسيط للطلبات فوق 10,000 ر.س.',
      icon: '💳'
    },
    {
      question: 'هل تقدمون خدمات خارج المدن الرئيسية؟',
      answer: 'نعم، نقدم خدماتنا في جميع أنحاء المملكة. قد تختلف أسعار التوصيل حسب المسافة.',
      icon: '📍'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] text-white p-6 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <HelpCircle className="w-6 h-6" />
                المساعدة والدعم
              </h1>
            </div>
          </div>
          <p className="text-white/90 text-sm mr-[52px]">نحن هنا لمساعدتك</p>
        </div>
      </div>

      {/* Contact Cards */}
      <div className="px-4 -mt-4 mb-6 space-y-3 relative z-10">
        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#630ddb]">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-xl flex items-center justify-center">
              <Phone className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-900 font-bold mb-1">اتصل بنا</h3>
              <p className="text-[#630ddb] font-bold text-lg" dir="ltr">+966 XX XXX XXXX</p>
              <p className="text-gray-600 text-xs">السبت - الخميس: 8 ص - 8 م</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#8b5cf6]">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#8b5cf6] to-[#a855f7] rounded-xl flex items-center justify-center">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-900 font-bold mb-1">راسلنا</h3>
              <p className="text-[#630ddb] font-bold">support@indufroid.site</p>
              <p className="text-gray-600 text-xs">نرد خلال 24 ساعة</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#a855f7]">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#a855f7] to-[#c084fc] rounded-xl flex items-center justify-center">
              <MessageCircle className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-900 font-bold mb-1">الدردشة المباشرة</h3>
              <button className="text-[#630ddb] font-bold hover:underline">
                ابدأ محادثة الآن
              </button>
              <p className="text-gray-600 text-xs">متاح الآن</p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-gray-900 mb-4 font-bold flex items-center gap-2">
          <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
          الأسئلة الشائعة
        </h2>
        
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all">
              <div className="flex items-start gap-3">
                <div className="text-3xl flex-shrink-0">{faq.icon}</div>
                <div className="flex-1">
                  <h3 className="text-gray-900 font-bold mb-2 flex items-start gap-2">
                    <span className="text-[#630ddb]">Q:</span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed flex items-start gap-2">
                    <span className="text-[#db0d44] font-bold">A:</span>
                    <span>{faq.answer}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Working Hours */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-gray-900 mb-4 font-bold flex items-center gap-2">
          <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
          أوقات العمل
        </h2>
        
        <div className="bg-gradient-to-r from-[#630ddb] to-[#db0d44] rounded-2xl p-6 shadow-lg text-white">
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-6 h-6" />
            <h3 className="font-bold text-lg">نحن متواجدون لخدمتك</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <span>السبت - الخميس</span>
              <span className="font-bold" dir="ltr">8:00 AM - 8:00 PM</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-white/20">
              <span>الجمعة</span>
              <span className="font-bold" dir="ltr">2:00 PM - 8:00 PM</span>
            </div>
            <div className="bg-white/20 rounded-xl p-3 mt-3">
              <p className="text-xs">
                💡 <strong>ملاحظة:</strong> خدمة العملاء متاحة على مدار الساعة للطوارئ
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-gray-900 mb-4 font-bold flex items-center gap-2">
          <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
          موقعنا
        </h2>
        
        <div className="bg-white rounded-2xl p-5 shadow-lg border-r-4 border-[#630ddb]">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-xl flex items-center justify-center flex-shrink-0">
              <MapPin className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-gray-900 font-bold mb-2">المقر الرئيسي</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                المملكة العربية السعودية<br />
                الرياض - حي الملقا<br />
                طريق الملك فهد
              </p>
            </div>
          </div>
          <a
            href="http://indufroid.site/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center py-3 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-lg transition-all"
          >
            زيارة الموقع الإلكتروني
          </a>
        </div>
      </div>

      {/* Additional Support */}
      <div className="px-4">
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-100">
          <div className="flex items-center gap-3 mb-3">
            <Building2 className="w-6 h-6 text-[#630ddb]" />
            <h3 className="text-gray-900 font-bold">هل تحتاج لمزيد من المساعدة؟</h3>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            فريق خدمة العملاء لدينا جاهز دائماً لمساعدتك في أي استفسار أو مشكلة تواجهك. لا تتردد في التواصل معنا عبر أي من القنوات المتاحة.
          </p>
          <div className="flex gap-2">
            <a
              href="mailto:support@indufroid.site"
              className="flex-1 py-3 bg-white border-2 border-[#630ddb] text-[#630ddb] font-bold rounded-xl text-center hover:bg-[#630ddb] hover:text-white transition-all"
            >
              إرسال بريد
            </a>
            <a
              href="tel:+966XXXXXXXXX"
              className="flex-1 py-3 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl text-center hover:shadow-lg transition-all"
            >
              اتصل الآن
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
