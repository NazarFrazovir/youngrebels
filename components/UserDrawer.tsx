import React, { useEffect, useState } from 'react';
import { X, Package, Calendar, Clock, ChevronRight } from 'lucide-react';
import { useOrders, Order } from '../context/OrderContext';

interface UserDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const UserDrawer: React.FC<UserDrawerProps> = ({ isOpen, onClose }) => {
  const { orders } = useOrders();
  const [activeTab, setActiveTab] = useState<'history' | 'profile'>('history');

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing': return 'text-yellow-500';
      case 'shipped': return 'text-blue-500';
      case 'delivered': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'processing': return 'Обробляється';
      case 'shipped': return 'Відправлено';
      case 'delivered': return 'Доставлено';
      default: return status;
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-black border-l border-white/10 z-[70] transform transition-transform duration-300 ease-out shadow-2xl flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <h2 className="text-xl font-black uppercase tracking-wider">Кабінет</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Tabs (Visual only for now since we focus on history) */}
        <div className="flex border-b border-white/10">
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'history' ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}
          >
            Історія Замовлень
          </button>
           {/* Placeholder for future Profile settings */}
          <button 
             onClick={() => setActiveTab('profile')}
             className={`flex-1 py-4 text-sm font-bold uppercase tracking-widest transition-colors ${activeTab === 'profile' ? 'bg-white text-black' : 'text-gray-500 hover:text-white'}`}
          >
            Профіль
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'history' ? (
            <>
                {orders.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 space-y-4">
                    <Package size={48} strokeWidth={1} />
                    <p className="text-lg">Історія замовлень порожня.</p>
                    <button 
                        onClick={onClose}
                        className="mt-4 text-white underline hover:text-gray-300 uppercase tracking-widest text-sm"
                    >
                        Зробити перше замовлення
                    </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="border border-white/10 p-4 rounded-sm animate-fade-in hover:border-white/30 transition-colors">
                            <div className="flex justify-between items-start mb-4 border-b border-white/5 pb-4">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Замовлення №</p>
                                    <p className="font-mono text-white font-bold">{order.id}</p>
                                </div>
                                <div className="text-right">
                                    <p className={`text-xs font-bold uppercase tracking-widest ${getStatusColor(order.status)}`}>
                                        {getStatusText(order.status)}
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1 flex items-center justify-end gap-1">
                                        <Clock size={10} />
                                        {formatDate(order.date)}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-3 mb-4">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center text-sm">
                                        <span className="text-gray-300">{item.name} <span className="text-gray-600">x{item.quantity}</span></span>
                                        <span className="text-white font-medium">{item.price * item.quantity} ₴</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex justify-between items-center pt-2 border-t border-white/5">
                                <span className="text-sm font-bold text-gray-400 uppercase">Сума</span>
                                <span className="text-lg font-bold text-white">{order.total} ₴</span>
                            </div>
                        </div>
                    ))}
                    </div>
                )}
            </>
          ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                  <p className="text-gray-500 uppercase tracking-widest">В розробці...</p>
              </div>
          )}
        </div>
      </div>
    </>
  );
};

export default UserDrawer;