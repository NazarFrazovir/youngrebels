import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';
import FadeIn from './FadeIn';

const ContactSection: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  return (
    <section id="contacts" className="py-24 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <FadeIn>
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-sm md:text-base uppercase tracking-[0.4em] text-white/60 mb-4">
              Get In Touch
            </h2>
            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white leading-none">
              Зв'яжись <span className="text-gray-500">з Нами</span>
            </h3>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Info */}
          <div className="space-y-12">
            <FadeIn delay={200} direction="right">
              <p className="text-gray-400 text-lg font-light leading-relaxed">
                Маєш питання щодо замовлення, співпраці або просто хочеш сказати привіт? 
                Ми завжди на зв'язку. Пиши нам в соцмережах або заповнюй форму.
              </p>
            </FadeIn>

            <div className="space-y-8">
              <FadeIn delay={300} direction="right">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-1">Email</h4>
                    <a href="mailto:support@youngrebels.ua" className="text-gray-400 hover:text-white transition-colors">support@youngrebels.ua</a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={400} direction="right">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-1">Телефон</h4>
                    <a href="tel:+380990000000" className="text-gray-400 hover:text-white transition-colors">+380 99 637 52 66</a>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={500} direction="right">
                <div className="flex items-start gap-6 group">
                  <div className="w-12 h-12 border border-white/20 flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-all">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-1">Офіс</h4>
                    <p className="text-gray-400">Черніці, вул. Головна, 13 (Showroom)</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Contact Form */}
          <FadeIn delay={400} direction="up">
            <div className="bg-brand-gray/30 p-8 md:p-10 rounded-sm border border-white/5">
              {formStatus === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-fade-in">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black mb-6">
                    <Send size={32} />
                  </div>
                  <h4 className="text-2xl font-black uppercase tracking-tighter mb-2">Повідомлення надіслано</h4>
                  <p className="text-gray-400">Ми відповімо тобі найближчим часом.</p>
                  <button 
                    onClick={() => setFormStatus('idle')}
                    className="mt-8 text-sm font-bold uppercase tracking-widest underline hover:text-gray-300"
                  >
                    Надіслати ще одне
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Твоє Ім'я</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:border-white focus:outline-none transition-colors placeholder:text-gray-800"
                      placeholder="Введи ім'я"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Email</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:border-white focus:outline-none transition-colors placeholder:text-gray-800"
                      placeholder="example@mail.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500">Повідомлення</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:border-white focus:outline-none transition-colors placeholder:text-gray-800 resize-none"
                      placeholder="Текст повідомлення..."
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className="w-full py-4 bg-white text-black font-black uppercase tracking-widest hover:bg-gray-200 transition-all flex items-center justify-center gap-2 group mt-4 disabled:opacity-70"
                  >
                    {formStatus === 'submitting' ? 'Надсилання...' : 'Надіслати'}
                    {!formStatus && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;