import { ChevronLeft, Clock, TrendingUp, Building2, Home, Sofa, Bed, Sparkles, Star, ArrowLeft } from 'lucide-react';
import { Order } from '../AppContent';
import { Logo } from './Logo';

interface HomeScreenProps {
  user: { name: string; email: string; photoURL?: string };
  onSelectService: () => void;
  recentOrders: Order[];
  onViewOrder: (orderId: string) => void;
}

const serviceInfo = {
  'studio': { name: 'شقة استوديو', emoji: '🏠', color: 'from-[#630ddb] to-[#8b5cf6]' },
  'one-bedroom': { name: 'غرفة وصالة', emoji: '🛋️', color: 'from-[#8b5cf6] to-[#a855f7]' },
  'two-bedroom': { name: 'غرفتين', emoji: '🏘️', color: 'from-[#a855f7] to-[#c084fc]' },
  'three-bedroom': { name: 'ثلاث غرف', emoji: '🏢', color: 'from-[#c084fc] to-[#db0d44]' },
  'deluxe-apartment': { name: 'شقة فاخرة', emoji: '✨', color: 'from-[#db0d44] to-[#ec4899]' }
};

const getServiceInfo = (serviceType: string) => {
  return serviceInfo[serviceType as keyof typeof serviceInfo] || {
    name: 'شقة استوديو',
    emoji: '🏠',
    color: 'from-[#630ddb] to-[#8b5cf6]'
  };
};

export function HomeScreen({ user, onSelectService, recentOrders, onViewOrder }: HomeScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-24" dir="rtl">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] text-white p-8 rounded-b-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-20 translate-x-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-16 -translate-x-16 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-purple-100 mb-1 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                مرحباً بك
              </p>
              <h1 className="text-2xl font-bold">{user.name}</h1>
            </div>
            <Logo size="md" showName={false} />
          </div>

          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-xl flex items-center justify-center shadow-md">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-gray-900 font-bold text-lg">تجهيز شقتك بأسلوب عصري</h2>
                <p className="text-gray-600 text-sm">حلول متكاملة للإيجار السريع</p>
              </div>
            </div>
            
            <button
              onClick={onSelectService}
              className="w-full bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white font-bold py-3.5 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all duration-300 transform flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              احجز خدمة تجهيز شقة
              <ArrowLeft className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 -mt-6 mb-8 relative z-10">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-full flex items-center justify-center mb-2 shadow-md">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">24/7</p>
              <p className="text-xs text-gray-600 text-center">خدمة متواصلة</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#a855f7] to-[#db0d44] rounded-full flex items-center justify-center mb-2 shadow-md">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">500+</p>
              <p className="text-xs text-gray-600 text-center">شقة مجهزة</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-4 shadow-lg hover:shadow-xl transition-all">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-[#db0d44] to-[#ec4899] rounded-full flex items-center justify-center mb-2 shadow-md">
                <Star className="w-6 h-6 text-white" />
              </div>
              <p className="text-2xl font-bold text-gray-900">4.9</p>
              <p className="text-xs text-gray-600 text-center">تقييم العملاء</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-gray-900 mb-4 font-bold flex items-center gap-2">
          <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
          خدماتنا
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:transform hover:scale-[1.02] border-r-4 border-[#630ddb]">
            <div className="w-14 h-14 bg-gradient-to-br from-[#630ddb] to-[#8b5cf6] rounded-2xl flex items-center justify-center mb-3 shadow-md">
              <span className="text-2xl">🏠</span>
            </div>
            <h3 className="text-gray-900 font-bold mb-1">شقة استوديو</h3>
            <p className="text-gray-600 text-xs leading-relaxed">تجهيز كامل للاستوديو</p>
          </div>
          
          <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:transform hover:scale-[1.02] border-r-4 border-[#8b5cf6]">
            <div className="w-14 h-14 bg-gradient-to-br from-[#8b5cf6] to-[#a855f7] rounded-2xl flex items-center justify-center mb-3 shadow-md">
              <span className="text-2xl">🛋️</span>
            </div>
            <h3 className="text-gray-900 font-bold mb-1">غرفة وصالة</h3>
            <p className="text-gray-600 text-xs leading-relaxed">أثاث عصري متكامل</p>
          </div>
          
          <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:transform hover:scale-[1.02] border-r-4 border-[#a855f7]">
            <div className="w-14 h-14 bg-gradient-to-br from-[#a855f7] to-[#c084fc] rounded-2xl flex items-center justify-center mb-3 shadow-md">
              <span className="text-2xl">🏘️</span>
            </div>
            <h3 className="text-gray-900 font-bold mb-1">شقة غرفتين</h3>
            <p className="text-gray-600 text-xs leading-relaxed">تجهيز شامل للعائلات</p>
          </div>
          
          <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:transform hover:scale-[1.02] border-r-4 border-[#c084fc]">
            <div className="w-14 h-14 bg-gradient-to-br from-[#c084fc] to-[#db0d44] rounded-2xl flex items-center justify-center mb-3 shadow-md">
              <span className="text-2xl">🏢</span>
            </div>
            <h3 className="text-gray-900 font-bold mb-1">ثلاث غرف</h3>
            <p className="text-gray-600 text-xs leading-relaxed">مثالية للعائلات الكبيرة</p>
          </div>

          <div className="col-span-2 bg-gradient-to-r from-[#630ddb] via-[#8b5cf6] to-[#db0d44] rounded-2xl p-5 shadow-md hover:shadow-xl transition-all hover:transform hover:scale-[1.02]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/95 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-md">
                <span className="text-2xl">✨</span>
              </div>
              <div className="flex-1">
                <h3 className="text-white font-bold mb-1 flex items-center gap-2">
                  شقة فاخرة
                  <Star className="w-4 h-4 text-yellow-300" />
                </h3>
                <p className="text-white/90 text-xs leading-relaxed">تجهيز VIP راقي ومميز</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      {recentOrders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-gray-900 font-bold flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
              آخر الحجوزات
            </h2>
          </div>

          <div className="space-y-3">
            {recentOrders.slice(0, 3).map((order) => {
              const service = getServiceInfo(order.serviceType);
              return (
                <div
                  key={order.id}
                  onClick={() => onViewOrder(order.id)}
                  className="bg-white rounded-2xl p-4 shadow-md hover:shadow-xl transition-all cursor-pointer hover:transform hover:scale-[1.01] border-r-4 border-[#630ddb]"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-sm`}>
                        <span className="text-2xl">{service.emoji}</span>
                      </div>
                      <div>
                        <h3 className="text-gray-900 font-bold">{service.name}</h3>
                        <p className="text-gray-600 text-xs">{order.date}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                        order.status === 'pending' ? 'bg-gray-900 text-white' :
                        order.status === 'in-progress' ? 'bg-gradient-to-r from-[#630ddb] to-[#8b5cf6] text-white' :
                        order.status === 'completed' ? 'bg-green-500 text-white' :
                        'bg-red-500 text-white'
                      }`}>
                        {order.status === 'pending' ? 'قيد الانتظار' :
                         order.status === 'in-progress' ? 'جاري التنفيذ' :
                         order.status === 'completed' ? 'مكتملة' : 'ملغاة'}
                      </div>
                      <ChevronLeft className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <p className="text-gray-600 text-sm">{order.address.substring(0, 30)}...</p>
                    <p className="text-[#630ddb] font-bold">{order.price} ر.س</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Why Choose Us */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-gray-900 mb-4 font-bold flex items-center gap-2">
          <span className="w-1.5 h-6 bg-gradient-to-b from-[#630ddb] to-[#db0d44] rounded-full"></span>
          لماذا نحن؟
        </h2>
        <div className="bg-gradient-to-br from-[#630ddb] to-[#db0d44] rounded-2xl p-6 shadow-lg text-white">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <span>✓</span>
              </div>
              <div>
                <h3 className="font-bold mb-1">جودة عالية</h3>
                <p className="text-sm text-white/90">أثاث وأجهزة من أفضل الماركات العالمية</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <span>✓</span>
              </div>
              <div>
                <h3 className="font-bold mb-1">سرعة في التنفيذ</h3>
                <p className="text-sm text-white/90">تجهيز كامل خلال 3-7 أيام فقط</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                <span>✓</span>
              </div>
              <div>
                <h3 className="font-bold mb-1">أسعار تنافسية</h3>
                <p className="text-sm text-white/90">باقات مرنة تناسب جميع الميزانيات</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}