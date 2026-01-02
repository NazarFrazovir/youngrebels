import React from 'react';
import { X } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-brand-black border border-white/20 w-full max-w-lg p-8 shadow-2xl animate-scale-in">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
        >
          <X size={24} />
        </button>

        <h3 className="text-2xl font-black uppercase tracking-tighter text-white mb-2">Таблиця Розмірів</h3>
        <p className="text-gray-400 text-sm mb-8">
          Всі виміри вказані в сантиметрах. Наші худі мають крій <span className="text-white font-bold">Oversize</span>.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/20">
                <th className="py-4 text-sm font-bold uppercase tracking-widest text-white">Розмір</th>
                <th className="py-4 text-sm font-bold uppercase tracking-widest text-gray-400">Довжина</th>
                <th className="py-4 text-sm font-bold uppercase tracking-widest text-gray-400">Ширина</th>
                <th className="py-4 text-sm font-bold uppercase tracking-widest text-gray-400">Рукав</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-4 font-bold text-white">S</td>
                <td className="py-4">70</td>
                <td className="py-4">58</td>
                <td className="py-4">62</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-4 font-bold text-white">M</td>
                <td className="py-4">72</td>
                <td className="py-4">60</td>
                <td className="py-4">63</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-4 font-bold text-white">L</td>
                <td className="py-4">74</td>
                <td className="py-4">62</td>
                <td className="py-4">64</td>
              </tr>
              <tr className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="py-4 font-bold text-white">XL</td>
                <td className="py-4">76</td>
                <td className="py-4">64</td>
                <td className="py-4">65</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-8 pt-6 border-t border-white/10 flex items-start gap-4">
            <div className="w-1/2">
                <p className="text-xs uppercase font-bold text-gray-500 mb-1">Як виміряти?</p>
                <p className="text-xs text-gray-400 leading-relaxed">
                    Розкладіть своє улюблене худі на рівній поверхні. Ширина вимірюється під пахвами, довжина — від плеча до низу.
                </p>
            </div>
            <div className="w-1/2 flex justify-end">
                {/* Visual placeholder for measurements */}
                <div className="border border-white/20 w-24 h-24 relative opacity-50">
                    <div className="absolute top-1/2 left-0 w-full border-t border-dashed border-white"></div>
                    <div className="absolute top-0 left-1/2 h-full border-l border-dashed border-white"></div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;