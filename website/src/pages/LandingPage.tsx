import { ArrowLeft, Smartphone, Star, MessageCircle, Download, Building2, Sparkles, CheckCircle, Users, Clock, Shield } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

export function LandingPage() {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.');
    setContactForm({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-xl flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-[#630ddb] to-[#db0d44] bg-clip-text text-transparent">
                  INDU FROID
                </h1>
                <p className="text-xs text-gray-600">تجهيز شقق للإيجار السريع</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-[#630ddb] transition-colors">المميزات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#630ddb] transition-colors">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-[#630ddb] transition-colors">المدونة</Link>
              <a href="#contact" className="text-gray-700 hover:text-[#630ddb] transition-colors">تواصل معنا</a>
              <Link 
                to="/app"
                className="px-6 py-2.5 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-lg hover:scale-105 transition-all"
              >
                دخول التطبيق
              </Link>
            </nav>

            <Link 
              to="/app"
              className="md:hidden px-4 py-2 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl text-sm"
            >
              دخول
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20 lg:py-32">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#630ddb]/10 rounded-full -translate-y-48 translate-x-48 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#db0d44]/10 rounded-full translate-y-48 -translate-x-48 blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
                <Sparkles className="w-4 h-4 text-[#630ddb]" />
                <span className="text-sm font-bold text-gray-900">الحل الأمثل لتجهيز الشقق</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                جهّز شقتك للإيجار
                <span className="block bg-gradient-to-r from-[#630ddb] to-[#db0d44] bg-clip-text text-transparent">
                  في وقت قياسي
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                نوفر لك حلول تجهيز شقق احترافية وسريعة مع أثاث عصري وأجهزة حديثة. 
                من الاستوديو إلى الشقة الفاخرة، نحن معك في كل خطوة.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  to="/app"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all"
                >
                  ابدأ الآن
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                
                <a
                  href="#download"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-gray-200 text-gray-900 font-bold rounded-xl hover:border-[#630ddb] hover:shadow-lg transition-all"
                >
                  <Download className="w-5 h-5" />
                  تحميل التطبيق
                </a>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    <img 
                      src="https://images.unsplash.com/photo-1765366574945-e2f1b4b1a5b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBhcmFiJTIwbWFuJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8fHx8MTc3MTk1MjE5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عميل راضٍ"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1689600944138-da3b150d9cb8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHBvcnRyYWl0JTIwaGFwcHl8ZW58MXx8fHwxNzcxODg4MTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عميل راضٍ"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1603987248955-9c142c5ae89b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHBvcnRyYWl0JTIwY29uZmlkZW50fGVufDF8fHx8MTc3MTg4MjcyNnww&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عميل راضٍ"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1762522921456-cdfe882d36c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzE4OTc0MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="عميل راضٍ"
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">+500 عميل</p>
                    <p className="text-xs text-gray-600">راضٍ عن خدماتنا</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="mr-2 text-sm font-bold text-gray-900">4.9/5</span>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-3xl rotate-3"></div>
                <div className="relative bg-white p-2 rounded-3xl shadow-2xl overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1757439402103-fc35542f96f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsdXh1cnklMjBhcGFydG1lbnQlMjBpbnRlcmlvciUyMGRlc2lnbiUyMGZ1cm5pdHVyZXxlbnwxfHx8fDE3NzE3NjM2MDd8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="شقة فاخرة مجهزة"
                    className="w-full h-auto rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              لماذا نحن الخيار الأفضل؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم خدمات متميزة تجمع بين السرعة والجودة والاحترافية
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Clock className="w-8 h-8" />,
                title: 'سرعة في التنفيذ',
                description: 'نجهز شقتك في وقت قياسي من 3-7 أيام حسب حجم الشقة',
                color: 'from-[#630ddb] to-[#8b5cf6]'
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'جودة مضمونة',
                description: 'نستخدم أفضل المواد والأثاث مع ضمان شامل على جميع خدماتنا',
                color: 'from-[#8b5cf6] to-[#a855f7]'
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'فريق محترف',
                description: 'فريق عمل مدرب على أعلى مستوى لضمان أفضل النتائج',
                color: 'from-[#a855f7] to-[#db0d44]'
              },
              {
                icon: <Sparkles className="w-8 h-8" />,
                title: 'تصاميم عصرية',
                description: 'نواكب أحدث صيحات التصميم الداخلي والديكور',
                color: 'from-[#db0d44] to-[#ec4899]'
              },
              {
                icon: <CheckCircle className="w-8 h-8" />,
                title: 'أسعار تنافسية',
                description: 'باقات متنوعة تناسب جميع الميزانيات دون المساومة على الجودة',
                color: 'from-[#630ddb] to-[#a855f7]'
              },
              {
                icon: <MessageCircle className="w-8 h-8" />,
                title: 'دعم على مدار الساعة',
                description: 'فريق خدمة العملاء جاهز للرد على استفساراتك في أي وقت',
                color: 'from-[#8b5cf6] to-[#db0d44]'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl border-2 border-gray-100 hover:border-[#630ddb] hover:shadow-xl transition-all group">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              ماذا يقول عملاؤنا؟
            </h2>
            <p className="text-xl text-gray-600">
              آراء حقيقية من عملاء راضين عن خدماتنا
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'أحمد العتيبي',
                role: 'مستثمر عقاري',
                avatar: '👨',
                rating: 5,
                comment: 'خدمة رائعة وسريعة! جهزوا لي 3 شقق في وقت قياسي بجودة عالية. التصاميم عصرية والأسعار ممتازة.'
              },
              {
                name: 'فاطمة المالكي',
                role: 'صاحبة عقارات',
                avatar: '👩',
                rating: 5,
                comment: 'احترافية عالية في التعامل. الفريق متعاون جداً وملتزم بالمواعيد. أنصح الجميع بالتعامل معهم.'
              },
              {
                name: 'خالد السعدون',
                role: 'وكيل عقاري',
                avatar: '👨‍💼',
                rating: 5,
                comment: 'تعاملت معهم في أكثر من مشروع. دائماً يفاجئونني بالجودة والاهتمام بالتفاصيل. شكراً لكم!'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-full flex items-center justify-center text-3xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed">"{testimonial.comment}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-3xl p-12 lg:p-16 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full translate-y-32 -translate-x-32 blur-3xl"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                حمّل التطبيق الآن
              </h2>
              <p className="text-xl mb-12 text-white/90 max-w-2xl mx-auto">
                ابدأ رحلتك في تجهيز الشقق مع تطبيق INDU FROID. متوفر على جميع المنصات
              </p>
              
              <div className="flex flex-wrap justify-center gap-4">
                <button className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all">
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <div className="text-xs text-gray-600">متوفر على</div>
                    <div className="text-lg">App Store</div>
                  </div>
                </button>
                
                <button className="inline-flex items-center gap-3 px-8 py-4 bg-white text-gray-900 font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all">
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <div className="text-xs text-gray-600">متوفر على</div>
                    <div className="text-lg">Google Play</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
              تواصل معنا
            </h2>
            <p className="text-xl text-gray-600">
              لديك استفسار؟ نحن هنا للمساعدة
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-900 font-bold mb-2">الاسم الكامل</label>
                <input
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] transition-colors"
                  placeholder="أدخل اسمك الكامل"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-bold mb-2">البريد الإلكتروني</label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] transition-colors"
                  placeholder="example@domain.com"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-bold mb-2">رقم الهاتف</label>
                <input
                  type="tel"
                  required
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] transition-colors"
                  placeholder="+966 XX XXX XXXX"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-gray-900 font-bold mb-2">رسالتك</label>
                <textarea
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] transition-colors resize-none"
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold rounded-xl hover:shadow-2xl hover:scale-[1.02] transition-all"
              >
                إرسال الرسالة
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">INDU FROID</h3>
                  <p className="text-xs text-gray-400">تجهيز شقق احترافي</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                نوفر حلول تجهيز شقق سريعة واحترافية بأفضل الأسعار
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="text-gray-400 hover:text-white transition-colors">المميزات</a></li>
                <li><a href="#testimonials" className="text-gray-400 hover:text-white transition-colors">آراء العملاء</a></li>
                <li><Link to="/blog" className="text-gray-400 hover:text-white transition-colors">المدونة</Link></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">تواصل معنا</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">خدماتنا</h4>
              <ul className="space-y-2 text-sm">
                <li className="text-gray-400">تجهيز شقة استوديو</li>
                <li className="text-gray-400">تجهيز غرفة وصالة</li>
                <li className="text-gray-400">تجهيز غرفتين</li>
                <li className="text-gray-400">تجهيز ثلاث غرف</li>
                <li className="text-gray-400">تجهيز شقة فاخرة</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>info@indufroid.site</li>
                <li>support@indufroid.site</li>
                <li dir="ltr">+966 XX XXX XXXX</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">
                © 2026 INDU FROID. جميع الحقوق محفوظة
              </p>
              <div className="text-sm text-gray-400">
                تطوير بواسطة{' '}
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#630ddb] hover:text-[#db0d44] font-bold transition-colors"
                >
                  Hoska Dev
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}