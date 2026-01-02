import React from 'react';
import { Instagram, Send } from 'lucide-react';

const Footer: React.FC = () => {

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      // Calculate offset for fixed header (approx 80px)
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-brand-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-white mb-6">
              Young<span className="text-gray-500">Rebels</span>.
            </h2>
            <p className="text-gray-400 max-w-sm mb-8">
              Ми створюємо не просто одяг, а маніфест. Для тих, хто не боїться йти проти течії. Вулична культура в кожному шві.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/sshop.style.ua?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all rounded-full"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://t.me/youngrebels1337" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all rounded-full"
                aria-label="Telegram"
              >
                <Send size={20} className="ml-0.5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Навігація</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <a 
                  href="#shop" 
                  onClick={(e) => handleNavClick(e, '#shop')}
                  className="hover:text-white transition-colors"
                >
                  Магазин
                </a>
              </li>
              <li>
                <a 
                  href="#shop" 
                  onClick={(e) => handleNavClick(e, '#shop')}
                  className="hover:text-white transition-colors"
                >
                  Колекції
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleNavClick(e, '#about')}
                  className="hover:text-white transition-colors"
                >
                  Про нас
                </a>
              </li>
              <li>
                <a 
                  href="#contacts" 
                  onClick={(e) => handleNavClick(e, '#contacts')}
                  className="hover:text-white transition-colors"
                >
                  Контакти
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Клієнтам</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Доставка та оплата</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Повернення</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Таблиця розмірів</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 uppercase tracking-wider">
          <p>&copy; 2024 YoungRebels. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;