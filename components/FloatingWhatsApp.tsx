
import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const FloatingWhatsApp: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <div className="group relative">
        {/* Tooltip */}
        <div className="absolute bottom-full right-0 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          <div className="bg-white text-slate-900 text-sm font-bold py-2 px-4 rounded-xl shadow-xl border border-slate-100 whitespace-nowrap">
            How can we help you? 🧼
          </div>
          {/* Tooltip triangle */}
          <div className="w-3 h-3 bg-white border-r border-b border-slate-100 rotate-45 absolute -bottom-1.5 right-6"></div>
        </div>

        {/* WhatsApp Button */}
        <a
          href={BUSINESS_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-pulse flex items-center justify-center w-16 h-16 bg-green-500 text-white rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110 active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle size={32} />
        </a>
      </div>
    </div>
  );
};

export default FloatingWhatsApp;
