import { ArrowRight, Home, Sofa, Bed, Building2, Sparkles, Star, Check } from 'lucide-react';
import { ServiceType } from '../AppContent';

interface ServiceSelectionProps {
  onSelectService: (serviceType: ServiceType) => void;
  onBack: () => void;
}

export function ServiceSelection({ onSelectService, onBack }: ServiceSelectionProps) {
  const services = [
    {
      id: 'studio' as ServiceType,
      name: 'شقة استوديو',
      emoji: '🏠',
      description: 'تجهيز شقة استوديو كاملة بأثاث عصري وأجهزة حديثة',
      price: 3500,
      duration: '3 أيام',
      features: [
        'سرير مفرد أو مزدوج فاخر',
        'مطبخ مجهز بالكامل',
        'حمام مع تجهيزات حديثة',
        'أثاث صالة مدمج',
        'أجهزة كهربائية أساسية'
      ],
      isSpecial: false
    },
    {
      id: 'one-bedroom' as ServiceType,
      name: 'غرفة وصالة',
      emoji: '🛋️',
      description: 'تجهيز شقة غرفة وصالة بأسلوب عصري ومريح',
      price: 5500,
      duration: '4 أيام',
      features: [
        'غرفة نوم رئيسية مجهزة',
        'صالة مع أثاث فاخر',
        'مطبخ أمريكي مجهز',
        'حمام بتشطيبات راقية',
        'أجهزة كهربائية متكاملة'
      ],
      isSpecial: false
    },
    {
      id: 'two-bedroom' as ServiceType,
      name: 'غرفتين وصالة',
      emoji: '🏘️',
      description: 'تجهيز شامل لشقة غرفتين مثالية للعائلات الصغيرة',
      price: 7500,
      duration: '5 أيام',
      features: [
        'غرفتين نوم مجهزتين بالكامل',
        'صالة واسعة مع أثاث مودرن',
        'مطبخ كبير مجهز',
        'حمامين بتجهيزات حديثة',
        'أجهزة كهربائية شاملة',
        'ديكورات عصرية'
      ],
      isSpecial: false
    },
    {
      id: 'three-bedroom' as ServiceType,
      name: 'ثلاث غرف وصالة',
      emoji: '🏢',
      description: 'تجهيز متكامل لشقة ثلاث غرف للعائلات الكبيرة',
      price: 9500,
      duration: '6 أيام',
      features: [
        'ثلاث غرف نوم فاخرة',
        'صالتين أو مجلس',
        'مطبخ واسع بأجهزة راقية',
        'حمامين + مغسلة',
        'تجهيزات كاملة للعائلات',
        'غرفة طعام منفصلة'
      ],
      isSpecial: false
    },
    {
      id: 'deluxe-apartment' as ServiceType,
      name: 'شقة فاخرة VIP',
      emoji: '✨',
      description: 'تجهيز فاخر وراقي مع تصميم مميز وأثاث من الدرجة الأولى',
      price: 15000,
      duration: '7 أيام',
      features: [
        'تصميم داخلي فاخر حسب الطلب',
        'أثاث من ماركات عالمية',
        'أجهزة ذكية متطورة',
        'تشطيبات راقية ومميزة',
        'إكسسوارات وديكورات فخمة',
        'خدمة تنسيق احترافية',
        'ضمان ممتد وصيانة دورية'
      ],
      isSpecial: true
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
                <Building2 className="w-6 h-6" />
                اختر نوع الشقة
              </h1>
            </div>
          </div>
          <p className="text-white/90 text-sm mr-[52px]">اختر الباقة المناسبة لاحتياجاتك</p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="space-y-4">
          {services.map((service) => (
            <div key={service.id} className="animate-fade-in">
              <button
                onClick={() => onSelectService(service.id)}
                className={`w-full bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] border-r-4 ${
                  service.isSpecial ? 'border-[#db0d44]' : 'border-[#630ddb]'
                } relative overflow-hidden group`}
              >
                {service.isSpecial && (
                  <div className="absolute top-0 left-0 bg-gradient-to-r from-[#db0d44] to-[#ec4899] text-white text-xs px-3 py-1 rounded-br-xl font-bold flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    الأكثر طلباً
                  </div>
                )}
                
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 ${
                    service.isSpecial 
                      ? 'bg-gradient-to-br from-[#db0d44] to-[#ec4899]' 
                      : 'bg-gradient-to-br from-[#630ddb] to-[#8b5cf6]'
                  } rounded-2xl flex items-center justify-center shadow-md flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <span className="text-3xl">{service.emoji}</span>
                  </div>
                  
                  <div className="flex-1 text-right">
                    <h2 className="text-gray-900 font-bold text-lg mb-1">{service.name}</h2>
                    <p className="text-gray-600 text-sm mb-3 leading-relaxed">{service.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm mb-3">
                      <div className="flex items-center gap-1 text-[#630ddb]">
                        <span className="font-bold">{service.price} ر.س</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-600">
                        <span>⏱️</span>
                        <span>{service.duration}</span>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-3 mb-3">
                      <p className="text-xs text-gray-700 font-bold mb-2">✨ يشمل:</p>
                      <div className="space-y-1">
                        {service.features.slice(0, 3).map((feature, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs text-gray-600">
                            <Check className="w-3 h-3 text-[#630ddb] flex-shrink-0" />
                            <span>{feature}</span>
                          </div>
                        ))}
                        {service.features.length > 3 && (
                          <p className="text-xs text-[#630ddb] font-bold mt-1">
                            + {service.features.length - 3} ميزة إضافية
                          </p>
                        )}
                      </div>
                    </div>

                    {service.isSpecial && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center justify-center gap-2 text-[#db0d44] text-sm font-bold">
                          <span className="w-2 h-2 bg-[#db0d44] rounded-full animate-pulse"></span>
                          <span>الباقة الأكثر شمولاً وفخامة</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-2xl p-6 shadow-md">
          <h3 className="text-white font-bold mb-3 flex items-center gap-2">
            <span className="text-xl">📋</span>
            معلومات مهمة
          </h3>
          <ul className="space-y-2 text-sm text-white/90">
            <li className="flex items-start gap-2">
              <span className="text-white">•</span>
              <span>جميع الأسعار شاملة التركيب والتوصيل</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-white">•</span>
              <span>يمكن تخصيص الباقة حسب احتياجاتك</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-white">•</span>
              <span>ضمان سنة على جميع الأثاث والأجهزة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-white">•</span>
              <span>إمكانية الدفع على دفعات مريحة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}