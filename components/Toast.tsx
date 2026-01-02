import React, { useEffect, useState } from 'react';
import { X, CheckCircle, Info } from 'lucide-react';
import { ToastType } from '../context/ToastContext';

interface ToastProps {
  id: string;
  message: string;
  type: ToastType;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, type, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  return (
    <div 
      className={`pointer-events-auto flex items-center gap-4 bg-brand-black border border-white/20 text-white px-5 py-4 shadow-2xl min-w-[300px] max-w-sm transition-all duration-500 transform ${
        isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
      }`}
    >
      <div className="flex-shrink-0">
        {type === 'success' ? (
          <CheckCircle className="text-white w-5 h-5" />
        ) : (
          <Info className="text-gray-400 w-5 h-5" />
        )}
      </div>
      
      <div className="flex-1">
        <p className="text-sm font-bold uppercase tracking-wider">{message}</p>
      </div>

      <button 
        onClick={() => {
          setIsVisible(false);
          setTimeout(onClose, 300); // Wait for exit animation
        }}
        className="text-gray-500 hover:text-white transition-colors"
      >
        <X size={16} />
      </button>
      
      {/* Progress Bar (Visual Timer) */}
      <div className="absolute bottom-0 left-0 h-[2px] bg-white animate-[shrink_3s_linear_forwards] w-full origin-left" />
      
      <style>{`
        @keyframes shrink {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
};

export default Toast;