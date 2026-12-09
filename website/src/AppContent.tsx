import { useState, useEffect } from 'react';
import { Home, Calendar, User, ClipboardList } from 'lucide-react';
import { LoginScreen } from './components/LoginScreen';
import { ForgotPassword } from './components/ForgotPassword';
import { ServiceSelection } from './components/ServiceSelection';
import { OrderForm } from './components/OrderForm';
import { OrderHistory } from './components/OrderHistory';
import { Profile } from './components/Profile';
import { SignUp } from './components/SignUp';
import { AccountInfo } from './components/AccountInfo';
import { Help } from './components/Help';
import { Privacy } from './components/Privacy';
import { HomeScreen } from './components/HomeScreen';
import { Terms } from './components/Terms';
import { DeleteAccountModal } from './components/DeleteAccountModal';

export type ServiceType = 'studio' | 'one-bedroom' | 'two-bedroom' | 'three-bedroom' | 'deluxe-apartment';

export interface Order {
  id: string;
  serviceType: ServiceType;
  date: string;
  time: string;
  address: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  price: number;
  details?: string;
  numberOfPeople?: number;
  tourDuration?: string;
  specialRequests?: string;
}

export interface User {
  name: string;
  email: string;
  photoURL: string;
}

const defaultOrders: Order[] = [
  {
    id: '1',
    serviceType: 'studio',
    date: '2026-02-25',
    time: '09:00',
    address: 'شقة استوديو 102، برج المارينا، الرياض',
    status: 'pending',
    price: 3500,
    details: 'تجهيز شقة استوديو كاملة بالأثاث والأجهزة',
    numberOfPeople: 2,
    tourDuration: '3 أيام',
    specialRequests: 'أثاث عصري وبسيط'
  },
  {
    id: '2',
    serviceType: 'one-bedroom',
    date: '2026-02-12',
    time: '10:00',
    address: 'شقة 205، حي الملقا، الرياض',
    status: 'completed',
    price: 5500,
    details: 'تجهيز شقة غرفة وصالة - أثاث كامل مع الأجهزة',
    numberOfPeople: 3,
    tourDuration: '4 أيام'
  },
  {
    id: '3',
    serviceType: 'two-bedroom',
    date: '2026-02-28',
    time: '08:00',
    address: 'شقة 401، حي النرجس، جدة',
    status: 'pending',
    price: 7500,
    details: 'تجهيز شقة غرفتين بأثاث عصري وكامل',
    numberOfPeople: 4,
    tourDuration: '5 أيام',
    specialRequests: 'ألوان فاتحة وأثاث مودرن'
  },
  {
    id: '4',
    serviceType: 'three-bedroom',
    date: '2026-02-10',
    time: '09:00',
    address: 'شقة 304، طريق الملك فهد، الدمام',
    status: 'completed',
    price: 9500,
    details: 'تجهيز شقة 3 غرف بالكامل للإيجار العائلي',
    numberOfPeople: 4,
    tourDuration: '6 أيام'
  },
  {
    id: '5',
    serviceType: 'deluxe-apartment',
    date: '2026-03-01',
    time: '10:00',
    address: 'شقة فاخرة 801، برج الفيصلية، الرياض',
    status: 'in-progress',
    price: 15000,
    details: 'تجهيز شقة فاخرة - أثاث راقي وأجهزة حديثة',
    numberOfPeople: 5,
    tourDuration: '7 أيام',
    specialRequests: 'تصميم فخم مع تجهيزات VIP'
  },
  {
    id: '6',
    serviceType: 'two-bedroom',
    date: '2026-01-30',
    time: '11:00',
    address: 'شقة 507، حي الياسمين، الخبر',
    status: 'completed',
    price: 7200,
    details: 'تجهيز شقة غرفتين للإيجار السريع',
    numberOfPeople: 3,
    tourDuration: '4 أيام'
  }
];

// بيانات الحساب التجريبي
const DEMO_EMAIL = 'demo@example.com';

export default function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'home' | 'service' | 'order' | 'history' | 'profile' | 'forgot-password' | 'signup' | 'account-info' | 'help' | 'privacy' | 'terms'>('home');
  const [previousScreen, setPreviousScreen] = useState<string>('home');
  const [selectedService, setSelectedService] = useState<ServiceType | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // تحميل البيانات من localStorage عند بدء التطبيق
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setIsLoggedIn(true);
    }
    
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    } else {
      // إذا لم توجد طلبات محفوظة، استخدم الطلبات الافتراضية
      setOrders(defaultOrders);
      localStorage.setItem('orders', JSON.stringify(defaultOrders));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    
    // تحميل الطلبات الافتراضية للحساب الجديد
    setOrders(defaultOrders);
    localStorage.setItem('orders', JSON.stringify(defaultOrders));
  };

  const handleSignUp = (userData: User) => {
    setUser(userData);
    setIsLoggedIn(true);
    // حفظ بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    // تفريغ جميع الطلبات للحساب الجديد
    setOrders([]);
    localStorage.removeItem('orders');
    // التحويل للصفحة الرئيسية
    setCurrentScreen('home');
  };

  const handleUpdateUser = (userData: User) => {
    setUser(userData);
    // تحديث بيانات المستخدم في localStorage
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleServiceSelect = (service: ServiceType) => {
    setSelectedService(service);
    setCurrentScreen('order');
  };

  const handleReorder = (order: Order) => {
    setSelectedService(order.serviceType);
    setCurrentScreen('order');
  };

  const handleOrderSubmit = (orderData: Omit<Order, 'id' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      status: 'pending'
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    // حفظ الطلبات في localStorage
    localStorage.setItem('orders', JSON.stringify(updatedOrders));
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    // حذف بيانات المستخدم من localStorage
    localStorage.removeItem('user');
  };

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('user');
    localStorage.removeItem('orders');
    // تسجيل الخروج والعودة للصفحة الرئيسية
    setIsLoggedIn(false);
    setCurrentScreen('home');
    setUser(null);
    setOrders([]);
    setShowDeleteModal(false);
  };

  if (!isLoggedIn) {
    if (currentScreen === 'forgot-password') {
      return <ForgotPassword onBack={() => setCurrentScreen('home')} />;
    }
    
    if (currentScreen === 'signup') {
      return (
        <SignUp 
          onSignUp={handleSignUp} 
          onBack={() => setCurrentScreen('home')}
          onPrivacy={() => {
            setPreviousScreen('signup');
            setCurrentScreen('privacy');
          }}
          onTerms={() => {
            setPreviousScreen('signup');
            setCurrentScreen('terms');
          }}
        />
      );
    }
    
    if (currentScreen === 'privacy') {
      return <Privacy onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    if (currentScreen === 'terms') {
      return <Terms onBack={() => setCurrentScreen(previousScreen as any)} />;
    }
    
    return (
      <LoginScreen 
        onLogin={handleLogin}
        onForgotPassword={() => setCurrentScreen('forgot-password')}
        onSignUp={() => setCurrentScreen('signup')}
        onPrivacy={() => {
          setPreviousScreen('home');
          setCurrentScreen('privacy');
        }}
        onTerms={() => {
          setPreviousScreen('home');
          setCurrentScreen('terms');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white" dir="rtl">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {user && (
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
            )}
            <span>{user?.name}</span>
          </div>
          <div className="flex gap-4">
            {currentScreen !== 'home' && (
              <button
                onClick={() => setCurrentScreen('home')}
                className="text-gray-800"
              >
                الرئيسية
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-md mx-auto">
        {currentScreen === 'home' && (
          <HomeScreen 
            user={user!}
            onSelectService={() => setCurrentScreen('service')}
            recentOrders={orders}
            onViewOrder={(orderId) => {
              // TODO: Navigate to order details
              console.log('View order:', orderId);
            }}
          />
        )}
        
        {currentScreen === 'service' && (
          <ServiceSelection 
            onSelectService={handleServiceSelect}
            onBack={() => setCurrentScreen('home')}
          />
        )}
        
        {currentScreen === 'order' && selectedService && (
          <OrderForm 
            serviceType={selectedService}
            onSubmit={handleOrderSubmit}
            onBack={() => setCurrentScreen('service')}
          />
        )}
        
        {currentScreen === 'history' && (
          <OrderHistory 
            orders={orders}
            onBack={() => setCurrentScreen('home')}
            onViewOrder={(orderId) => {
              // TODO: Navigate to order details
              console.log('View order:', orderId);
            }}
            onReorder={handleReorder}
          />
        )}
        
        {currentScreen === 'profile' && user && (
          <Profile 
            user={user}
            onBack={() => setCurrentScreen('home')} 
            onLogout={handleLogout}
            onAccountInfo={() => setCurrentScreen('account-info')}
            onHelp={() => setCurrentScreen('help')}
            onPrivacy={() => setCurrentScreen('privacy')}
            onTerms={() => setCurrentScreen('terms')}
            onDeleteAccount={handleDeleteAccount}
          />
        )}
        
        {currentScreen === 'account-info' && user && (
          <AccountInfo user={user} onBack={() => setCurrentScreen('profile')} onUpdateUser={handleUpdateUser} />
        )}
        
        {currentScreen === 'help' && (
          <Help onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'privacy' && (
          <Privacy onBack={() => setCurrentScreen('profile')} />
        )}
        
        {currentScreen === 'terms' && (
          <Terms onBack={() => setCurrentScreen('profile')} />
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-gray-200 max-w-md mx-auto shadow-2xl z-50">
        <div className="flex justify-around py-2">
          <button
            onClick={() => setCurrentScreen('home')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'home' 
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <Home className={`w-6 h-6 transition-all ${
                  currentScreen === 'home' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'home'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                الرئيسية
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('service')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'service' || currentScreen === 'order' 
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <ClipboardList className={`w-6 h-6 transition-all ${
                  currentScreen === 'service' || currentScreen === 'order' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'service' || currentScreen === 'order'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                حجز خدمة
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('history')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'history' 
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <Calendar className={`w-6 h-6 transition-all ${
                  currentScreen === 'history' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'history'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                حجوزاتي
              </span>
            </div>
          </button>

          <button
            onClick={() => setCurrentScreen('profile')}
            className="relative group"
          >
            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${
              currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                ? 'transform -translate-y-1' 
                : ''
            }`}>
              <div className={`rounded-xl p-2.5 transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'bg-gradient-to-r from-[#630ddb] to-[#db0d44] shadow-lg'
                  : 'bg-transparent group-hover:bg-gray-100'
              }`}>
                <User className={`w-6 h-6 transition-all ${
                  currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms' ? 'text-white' : 'text-gray-500 group-hover:text-gray-900'
                }`} />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                currentScreen === 'profile' || currentScreen === 'account-info' || currentScreen === 'help' || currentScreen === 'privacy' || currentScreen === 'terms'
                  ? 'text-gray-900 font-bold'
                  : 'text-gray-500'
              }`}>
                حسابي
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDeleteAccount}
      />
    </div>
  );
}