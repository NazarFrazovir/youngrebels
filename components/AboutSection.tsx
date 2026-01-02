import React from 'react';
import FadeIn from './FadeIn';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <FadeIn direction="right" delay={200}>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-4 border-l-4 border-white/20"></div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-4 border-r-4 border-white/20"></div>
              <img 
                src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Young Rebels Lifestyle" 
                className="w-full h-auto grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </FadeIn>

          <div>
            <FadeIn delay={0}>
              <h2 className="text-sm uppercase tracking-[0.4em] text-white/60 mb-4">Наш Маніфест</h2>
            </FadeIn>
            
            <FadeIn delay={200}>
              <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white mb-8 leading-none">
                Not Just <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-700">A Brand.</span>
              </h3>
            </FadeIn>
            
            <FadeIn delay={400}>
              <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
                <p>
                  <strong className="text-white">YoungRebels</strong> народився на вулицях, де шум міста змішується з ритмом серця. Ми не створюємо одяг для мас. Ми створюємо броню для тих, хто наважується бути собою.
                </p>
                <p>
                  Кожен шов, кожен принт, кожна деталь — це заява. Це відмова від сірості та посередності. Ми віримо в свободу самовираження і силу молодості, яка не має віку.
                </p>
              </div>
            </FadeIn>

            <div className="mt-10 pt-10 border-t border-white/10 flex flex-col sm:flex-row gap-8">
              <FadeIn delay={600} direction="up">
                <div>
                  <span className="block text-3xl font-black text-white">01</span>
                  <span className="text-sm uppercase tracking-wider text-gray-500">Якість</span>
                </div>
              </FadeIn>
              <FadeIn delay={700} direction="up">
                <div>
                  <span className="block text-3xl font-black text-white">02</span>
                  <span className="text-sm uppercase tracking-wider text-gray-500">Стиль</span>
                </div>
              </FadeIn>
              <FadeIn delay={800} direction="up">
                <div>
                  <span className="block text-3xl font-black text-white">03</span>
                  <span className="text-sm uppercase tracking-wider text-gray-500">Свобода</span>
                </div>
              </FadeIn>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;