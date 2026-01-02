import React, { useState, useEffect } from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, ArrowLeft, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';

type CartView = 'list' | 'checkout' | 'success';

const CartDrawer: React.FC = () => {
  const { isOpen, closeCart, items, removeFromCart, clearCart, cartTotal } = useCart();
  const { addOrder } = useOrders();
  const [view, setView] = useState<CartView>('list');
  const [isLoading, setIsLoading] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [department, setDepartment] = useState('');
  const [phoneError, setPhoneError] = useState(false);

  // Reset view when cart closes
  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        setView('list');
        // Optional: clear form or keep it
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const formatPhoneNumber = (value: string) => {
    // 1. Remove all non-digits
    const digits = value.replace(/\D/g, '');

    // 2. Handle prefix logic
    // If user starts typing 099... treat it as 38099...
    // If user starts typing 380... keep it
    let cleanNumber = digits;
    if (cleanNumber.startsWith('380')) {
       cleanNumber = cleanNumber; 
    } else if (cleanNumber.startsWith('0')) {
        cleanNumber = '38' + cleanNumber;
    } else if (cleanNumber.length > 0) {
        // If they type '9', assume '3809'
        cleanNumber = '380' + cleanNumber;
    }

    // Limit to 12 digits (380 XX XXX XX XX)
    cleanNumber = cleanNumber.substring(0, 12);

    // 3. Apply formatting
    // Pattern: +380 (XX) XXX-XX-XX
    let formatted = '';
    if (cleanNumber.length > 0) formatted += '+' + cleanNumber.substring(0, 3);
    if (cleanNumber.length > 3) formatted += ' (' + cleanNumber.substring(3, 5);
    if (cleanNumber.length > 5) formatted += ') ' + cleanNumber.substring(5, 8);
    if (cleanNumber.length > 8) formatted += '-' + cleanNumber.substring(8, 10);
    if (cleanNumber.length > 10) formatted += '-' + cleanNumber.substring(10, 12);

    return { raw: cleanNumber, formatted };
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { raw, formatted } = formatPhoneNumber(e.target.value);
    setPhone(formatted);
    // Validate length: 380 + 9 digits = 12 digits total
    if (raw.length === 12) {
        setPhoneError(false);
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Strict Validation
    const digits = phone.replace(/\D/g, '');
    if (digits.length !== 12) {
        setPhoneError(true);
        return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Add to Order History
      addOrder({
          items: [...items], // Copy items
          total: cartTotal,
          customer: { name, phone, city: `${city}, ${department}` }
      });

      setIsLoading(false);
      clearCart();
      setView('success');
      
      // Clear form
      setName('');
      setPhone('');
      setCity('');
      setDepartment('');
    }, 1500);
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-black border-l border-white/10 z-[70] transform transition-transform duration-300 ease-out shadow-2xl flex flex-col ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            {view === 'checkout' && (
              <button onClick={() => setView('list')} className="mr-2 hover:text-gray-300 transition-colors">
                <ArrowLeft size={20} />
              </button>
            )}
            <h2 className="text-xl font-black uppercase tracking-wider flex items-center gap-2">
              {view === 'success' ? 'Успіх' : view === 'checkout' ? 'Оформлення' : 'Кошик'}
            </h2>
          </div>
          <button onClick={closeCart} className="text-gray-400 hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 relative">
          
          {/* VIEW: CART LIST */}
          {view === 'list' && (
            <>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 space-y-4">
                  <ShoppingBag size={48} strokeWidth={1} />
                  <p className="text-lg">Твій кошик порожній.</p>
                  <button 
                    onClick={closeCart}
                    className="mt-4 text-white underline hover:text-gray-300 uppercase tracking-widest text-sm"
                  >
                    Продовжити покупки
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.cartItemId} className="flex gap-4 animate-fade-in">
                      <div className="w-20 h-24 flex-shrink-0 bg-gray-800 overflow-hidden rounded-sm">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-bold text-white uppercase text-sm">{item.name}</h3>
                            <button 
                              onClick={() => removeFromCart(item.cartItemId)}
                              className="text-gray-500 hover:text-red-500 transition-colors p-1"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <p className="text-gray-400 text-xs mt-1 uppercase tracking-wider">Розмір: {item.size}</p>
                          <p className="text-gray-400 text-xs mt-1">Кількість: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-white">{item.price * item.quantity} ₴</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* VIEW: CHECKOUT FORM */}
          {view === 'checkout' && (
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-gray-400 tracking-wider">Ім'я та Прізвище</label>
                <input 
                    required 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border border-white/20 p-3 text-white focus:border-white focus:outline-none transition-colors placeholder:text-gray-700" 
                    placeholder="Тарас Шевченко" 
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-gray-400 tracking-wider">Телефон</label>
                <input 
                    required 
                    type="tel" 
                    value={phone}
                    onChange={handlePhoneChange}
                    onBlur={() => {
                        const digits = phone.replace(/\D/g, '');
                        setPhoneError(digits.length !== 12);
                    }}
                    className={`w-full bg-transparent border p-3 text-white focus:outline-none transition-colors placeholder:text-gray-700 ${phoneError ? 'border-red-500' : 'border-white/20 focus:border-white'}`} 
                    placeholder="+380 (99) 000-00-00" 
                />
                {phoneError && <p className="text-red-500 text-xs">Введіть коректний номер: +380...</p>}
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-gray-400 tracking-wider">Місто</label>
                <input 
                    required 
                    type="text" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-transparent border border-white/20 p-3 text-white focus:border-white focus:outline-none transition-colors placeholder:text-gray-700" 
                    placeholder="Київ" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase font-bold text-gray-400 tracking-wider">Відділення НП</label>
                <input 
                    required 
                    type="text" 
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-transparent border border-white/20 p-3 text-white focus:border-white focus:outline-none transition-colors placeholder:text-gray-700" 
                    placeholder="Відділення №1" 
                />
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex justify-between mb-2 text-sm text-gray-400">
                  <span>Доставка</span>
                  <span>За тарифами перевізника</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-white uppercase">
                  <span>До сплати</span>
                  <span>{cartTotal} ₴</span>
                </div>
              </div>
            </form>
          )}

          {/* VIEW: SUCCESS */}
          {view === 'success' && (
            <div className="h-full flex flex-col items-center justify-center text-center animate-scale-in">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black mb-6">
                <CheckCircle size={40} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-tighter mb-2">Замовлення прийнято!</h3>
              <p className="text-gray-400 mb-8 max-w-xs">
                Дякуємо, що обрав YoungRebels. Менеджер зв'яжеться з тобою найближчим часом для підтвердження.
              </p>
              <button 
                onClick={closeCart}
                className="px-8 py-3 border border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors"
              >
                Продовжити
              </button>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        {view === 'list' && items.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-brand-black">
            <div className="flex justify-between items-center mb-6 text-lg font-bold uppercase">
              <span>Разом:</span>
              <span>{cartTotal} ₴</span>
            </div>
            <button 
              onClick={() => setView('checkout')}
              className="w-full py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group"
            >
              Оформити
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}

        {view === 'checkout' && (
          <div className="p-6 border-t border-white/10 bg-brand-black">
            <button 
              type="submit"
              form="checkout-form"
              disabled={isLoading}
              className="w-full py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Обробка...' : 'Підтвердити замовлення'}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;