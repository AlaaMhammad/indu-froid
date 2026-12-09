import { useState } from 'react';
import { ArrowRight, Check, MapPin, Calendar as CalendarIcon, Clock, Users, FileText, Plus, Minus } from 'lucide-react';
import { ServiceType, Order } from '../AppContent';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onBack: () => void;
}

export function OrderForm({ serviceType, onSubmit, onBack }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    numberOfPeople: 2,
    duration: '3-5 أيام',
    specialRequests: '',
    pickupLocation: '',
    notes: '',
    price: serviceType === 'studio' ? 3500 :
           serviceType === 'one-bedroom' ? 5500 :
           serviceType === 'two-bedroom' ? 7500 :
           serviceType === 'three-bedroom' ? 9500 :
           15000
  });

  const serviceInfo = {
    'studio': { name: 'شقة استوديو', emoji: '🏠', color: 'from-[#630ddb] to-[#8b5cf6]' },
    'one-bedroom': { name: 'غرفة وصالة', emoji: '🛋️', color: 'from-[#8b5cf6] to-[#a855f7]' },
    'two-bedroom': { name: 'غرفتين وصالة', emoji: '🏘️', color: 'from-[#a855f7] to-[#c084fc]' },
    'three-bedroom': { name: 'ثلاث غرف وصالة', emoji: '🏢', color: 'from-[#c084fc] to-[#db0d44]' },
    'deluxe-apartment': { name: 'شقة فاخرة VIP', emoji: '✨', color: 'from-[#db0d44] to-[#ec4899]' }
  };

  const service = serviceInfo[serviceType];

  const handleSubmit = () => {
    const order: Omit<Order, 'id' | 'status'> = {
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      price: formData.price,
      details: formData.details,
      numberOfPeople: formData.numberOfPeople,
      tourDuration: formData.duration,
      specialRequests: formData.specialRequests || undefined
    };
    
    onSubmit(order);
  };

  const isStepValid = (step: number): boolean => {
    switch (step) {
      case 1:
        return formData.details.length > 0 && formData.numberOfPeople > 0;
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address.length > 10;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (currentStep < 4 && isStepValid(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const durationOptions = [
    '3 أيام',
    '4 أيام',
    '5 أيام',
    '6 أيام',
    '7 أيام',
    'أسبوعين',
    'شهر'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] text-white p-6 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">تفاصيل الحجز</h1>
            </div>
          </div>

          {/* Service Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-md`}>
                <span className="text-2xl">{service.emoji}</span>
              </div>
              <div className="flex-1">
                <h2 className="text-gray-900 font-bold">{service.name}</h2>
                <p className="text-gray-600 text-sm">{formData.price} ر.س</p>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`flex-1 h-2 rounded-full mx-1 transition-all ${
                    step <= currentStep ? 'bg-white' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between text-xs text-white/90">
              <span>التفاصيل</span>
              <span>التاريخ</span>
              <span>الموقع</span>
              <span>المراجعة</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-r-4 border-[#630ddb]">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-[#630ddb]" />
                  <span className="font-bold">وصف متطلبات التجهيز</span>
                </label>
                <textarea
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all resize-none hover:border-gray-300"
                  rows={4}
                  placeholder="مثال: أحتاج أثاث مودرن، ألوان فاتحة، مطبخ مجهز بالكامل..."
                  required
                />
                <p className="text-xs text-gray-500 mt-2">صف احتياجاتك وتفضيلاتك للتجهيز</p>
              </div>

              <div>
                <label className="block text-gray-900 mb-3 font-bold">المدة المتوقعة للتجهيز</label>
                <div className="grid grid-cols-3 gap-2">
                  {durationOptions.slice(0, 6).map((duration) => (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => setFormData({ ...formData, duration })}
                      className={`p-3 rounded-xl border-2 transition-all text-sm font-medium ${
                        formData.duration === duration
                          ? 'border-[#630ddb] bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] text-white shadow-md'
                          : 'border-gray-200 hover:border-[#630ddb] hover:bg-gray-50'
                      }`}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-gray-900 mb-3 flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#630ddb]" />
                  <span className="font-bold">عدد الأشخاص في فريق التجهيز</span>
                </label>
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                    className="w-12 h-12 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-xl flex items-center justify-center hover:shadow-lg transition-all shadow-md"
                  >
                    <Minus className="w-5 h-5 text-white" />
                  </button>
                  <div className="w-20 h-12 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900">{formData.numberOfPeople}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, numberOfPeople: Math.min(10, formData.numberOfPeople + 1) })}
                    className="w-12 h-12 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-xl flex items-center justify-center hover:shadow-lg transition-all shadow-md"
                  >
                    <Plus className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-900 mb-3 font-bold">طلبات خاصة (اختياري)</label>
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all resize-none hover:border-gray-300"
                  rows={3}
                  placeholder="مثال: تفضيل ألوان معينة، نوع أثاث محدد، تصميم خاص..."
                />
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-gray-900 mb-3 flex items-center gap-2">
                  <CalendarIcon className="w-5 h-5 text-[#630ddb]" />
                  <span className="font-bold">تاريخ بدء التجهيز</span>
                </label>
                <div className="relative">
                  <CalendarIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all hover:border-gray-300"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-900 mb-3 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#630ddb]" />
                  <span className="font-bold">الوقت المفضل</span>
                </label>
                <div className="relative">
                  <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="time"
                    required
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all hover:border-gray-300"
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-xl p-4">
                <p className="text-sm text-white text-center font-medium flex items-center justify-center gap-2">
                  <span>💡</span>
                  يُنصح بالحجز قبل 5 أيام على الأقل لضمان التوفر
                </p>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-100">
                <h3 className="text-gray-900 font-bold mb-2 text-sm">⏰ أوقات العمل المتاحة:</h3>
                <ul className="space-y-1 text-xs text-gray-600">
                  <li>• السبت - الخميس: 8:00 ص - 8:00 م</li>
                  <li>• الجمعة: 2:00 م - 8:00 م</li>
                </ul>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <label className="block text-gray-900 mb-3 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#630ddb]" />
                  <span className="font-bold">عنوان الشقة</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute right-3 top-3 text-gray-400 w-5 h-5" />
                  <textarea
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all resize-none hover:border-gray-300"
                    rows={3}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى، رقم الشقة..."
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">الرجاء كتابة العنوان بالتفصيل</p>
              </div>

              <div>
                <label className="block text-gray-900 mb-3 font-bold">نقطة التسليم (اختياري)</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all hover:border-gray-300"
                  placeholder="مثال: برج الفيصلية، حي الملقا..."
                />
              </div>

              <div>
                <label className="block text-gray-900 mb-3 font-bold">ملاحظات إضافية (اختياري)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#630ddb] focus:ring-2 focus:ring-[#630ddb]/20 transition-all resize-none hover:border-gray-300"
                  rows={3}
                  placeholder="أي معلومات إضافية تساعدنا في تقديم خدمة أفضل..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-gray-900 font-bold text-xl mb-2">مراجعة الطلب</h2>
                <p className="text-gray-600 text-sm">تأكد من صحة جميع المعلومات قبل التأكيد</p>
              </div>

              <div className="space-y-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4">
                <div className="flex items-center justify-between py-2 border-b border-purple-100">
                  <span className="text-gray-600 text-sm">نوع الشقة:</span>
                  <span className="text-gray-900 font-bold text-sm">{service.name}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-purple-100">
                  <span className="text-gray-600 text-sm">التاريخ:</span>
                  <span className="text-gray-900 font-bold text-sm">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-purple-100">
                  <span className="text-gray-600 text-sm">الوقت:</span>
                  <span className="text-gray-900 font-bold text-sm">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-purple-100">
                  <span className="text-gray-600 text-sm">المدة المتوقعة:</span>
                  <span className="text-gray-900 font-bold text-sm">{formData.duration}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-purple-100">
                  <span className="text-gray-600 text-sm">عدد الأشخاص:</span>
                  <span className="text-gray-900 font-bold text-sm">{formData.numberOfPeople}</span>
                </div>
                <div className="flex items-start justify-between py-2 border-b border-purple-100">
                  <span className="text-gray-600 text-sm">العنوان:</span>
                  <span className="text-gray-900 font-bold text-sm text-left max-w-[60%]">{formData.address}</span>
                </div>
                {formData.pickupLocation && (
                  <div className="flex items-start justify-between py-2 border-b border-purple-100">
                    <span className="text-gray-600 text-sm">نقطة التسليم:</span>
                    <span className="text-gray-900 font-bold text-sm text-left">{formData.pickupLocation}</span>
                  </div>
                )}
                <div className="flex items-center justify-between py-3 bg-gradient-to-r from-[#630ddb] to-[#db0d44] -mx-4 px-4 rounded-b-xl mt-2">
                  <span className="text-white font-bold">الإجمالي (شامل الضريبة):</span>
                  <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-white border-2 border-[#630ddb] rounded-xl p-4">
                <p className="text-xs text-gray-600 leading-relaxed">
                  ⚠️ بالضغط على "تأكيد الحجز"، أنت توافق على 
                  <span className="text-[#630ddb] font-bold"> الشروط والأحكام </span>
                  وتؤكد صحة جميع المعلومات المقدمة.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                onClick={prevStep}
                className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition-all"
              >
                رجوع
              </button>
            )}
            
            {currentStep < 4 ? (
              <button
                onClick={nextStep}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3 rounded-xl transition-all font-bold ${
                  isStepValid(currentStep)
                    ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white hover:shadow-lg hover:scale-[1.02]'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold py-3 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all"
              >
                تأكيد الحجز ✓
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-gradient-to-r from-[#630ddb] to-[#db0d44] rounded-xl p-4 flex items-center justify-between shadow-md">
            <span className="text-white font-bold">التكلفة المتوقعة:</span>
            <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}