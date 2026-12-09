import { useState } from 'react';
import { ArrowRight, Filter, Search, Calendar, Clock, MapPin, ChevronLeft, Star } from 'lucide-react';
import { Order } from '../AppContent';

interface OrderHistoryProps {
  orders: Order[];
  onBack: () => void;
  onViewOrder: (orderId: string) => void;
  onReorder: (order: Order) => void;
}

type FilterType = 'all' | 'active' | 'completed';

export function OrderHistory({ orders, onBack, onViewOrder, onReorder }: OrderHistoryProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const getStatusInfo = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return { label: 'قيد الانتظار', color: 'bg-gray-900 text-white' };
      case 'in-progress':
        return { label: 'جاري التنفيذ', color: 'bg-gradient-to-r from-[#630ddb] to-[#8b5cf6] text-white' };
      case 'completed':
        return { label: 'مكتملة', color: 'bg-green-500 text-white' };
      case 'cancelled':
        return { label: 'ملغاة', color: 'bg-red-500 text-white' };
      default:
        return { label: 'غير معروف', color: 'bg-gray-500 text-white' };
    }
  };

  const serviceInfo = {
    'studio': { name: 'شقة استوديو', emoji: '🏠', color: 'from-[#630ddb] to-[#8b5cf6]' },
    'one-bedroom': { name: 'غرفة وصالة', emoji: '🛋️', color: 'from-[#8b5cf6] to-[#a855f7]' },
    'two-bedroom': { name: 'غرفتين وصالة', emoji: '🏘️', color: 'from-[#a855f7] to-[#c084fc]' },
    'three-bedroom': { name: 'ثلاث غرف وصالة', emoji: '🏢', color: 'from-[#c084fc] to-[#db0d44]' },
    'deluxe-apartment': { name: 'شقة فاخرة VIP', emoji: '✨', color: 'from-[#db0d44] to-[#ec4899]' }
  };

  const getServiceInfo = (serviceType: string) => {
    return serviceInfo[serviceType as keyof typeof serviceInfo] || {
      name: 'شقة استوديو',
      emoji: '🏠',
      color: 'from-[#630ddb] to-[#8b5cf6]'
    };
  };

  const filteredOrders = orders.filter(order => {
    // Filter by status
    if (filter === 'active' && (order.status === 'completed' || order.status === 'cancelled')) {
      return false;
    }
    if (filter === 'completed' && order.status !== 'completed') {
      return false;
    }

    // Filter by search query
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase();
      const service = getServiceInfo(order.serviceType);
      return (
        service.name.toLowerCase().includes(searchLower) ||
        order.address.toLowerCase().includes(searchLower) ||
        order.date.includes(searchQuery)
      );
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] text-white p-6 rounded-b-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12 blur-2xl"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <button
              onClick={onBack}
              className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">حجوزاتي</h1>
              <p className="text-white/90 text-sm">{orders.length} حجز إجمالي</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن حجز..."
              className="w-full pr-11 pl-4 py-3 rounded-xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="px-4 -mt-4 mb-6 relative z-10">
        <div className="bg-white rounded-2xl p-2 shadow-lg flex gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
              filter === 'all'
                ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            الكل
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
              filter === 'active'
                ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            نشطة
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
              filter === 'completed'
                ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            مكتملة
          </button>
        </div>
      </div>

      {/* Orders List */}
      <div className="px-4 space-y-4">
        {filteredOrders.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-br from-[#630ddb]/10 to-[#db0d44]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-gray-900 font-bold text-lg mb-2">لا توجد حجوزات</h3>
            <p className="text-gray-600 text-sm">
              {searchQuery ? 'لم يتم العثور على نتائج للبحث' : 'لم تقم بأي حجوزات بعد'}
            </p>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const service = getServiceInfo(order.serviceType);
            const statusInfo = getStatusInfo(order.status);
            
            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all cursor-pointer border-r-4 border-[#630ddb] animate-fade-in"
                onClick={() => onViewOrder(order.id)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-md`}>
                      <span className="text-2xl">{service.emoji}</span>
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold flex items-center gap-2">
                        {service.name}
                        {order.serviceType === 'deluxe-apartment' && (
                          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        )}
                      </h3>
                      <p className="text-gray-600 text-xs">رقم الطلب: #{order.id}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className={`px-3 py-1 rounded-full text-xs font-bold ${statusInfo.color}`}>
                      {statusInfo.label}
                    </div>
                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4 text-[#630ddb]" />
                    <span>{order.date}</span>
                    <Clock className="w-4 h-4 text-[#630ddb] mr-2" />
                    <span>{order.time}</span>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <MapPin className="w-4 h-4 text-[#630ddb] mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-1">{order.address}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600 text-sm">التكلفة:</span>
                    <span className="text-[#630ddb] font-bold text-lg">{order.price} ر.س</span>
                  </div>
                  
                  {order.status === 'completed' && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onReorder(order);
                      }}
                      className="px-4 py-2 bg-gradient-to-r from-[#630ddb] to-[#db0d44] text-white text-xs font-bold rounded-lg hover:shadow-md transition-all"
                    >
                      إعادة الطلب
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Summary Card */}
      {filteredOrders.length > 0 && (
        <div className="px-4 mt-6">
          <div className="bg-gradient-to-r from-[#630ddb] to-[#db0d44] rounded-2xl p-6 shadow-lg text-white">
            <h3 className="font-bold mb-4 text-lg">📊 ملخص الحجوزات</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">
                  {orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length}
                </div>
                <div className="text-xs text-white/80">نشطة</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">
                  {orders.filter(o => o.status === 'completed').length}
                </div>
                <div className="text-xs text-white/80">مكتملة</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold mb-1">
                  {orders.reduce((sum, o) => sum + o.price, 0).toLocaleString()}
                </div>
                <div className="text-xs text-white/80">ر.س إجمالي</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}