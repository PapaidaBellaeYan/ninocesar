import React from 'react';
import { Calendar, Instagram, Sparkles, MessageCircle } from 'lucide-react';

interface MobileQuickBarProps {
  onOpenChat: () => void;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({ onOpenChat }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#0a0a0d]/95 backdrop-blur-lg border-t border-amber-500/30 p-2.5 px-4 shadow-2xl">
      <div className="grid grid-cols-2 gap-2.5">
        <button
          onClick={onOpenChat}
          className="w-full py-2.5 px-3 rounded-xl bg-[#1a1a22] border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Falar com Nino AI</span>
        </button>

        <a
          href="https://www.instagram.com/cantorninocesar"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-3 rounded-xl gold-button-gradient text-black font-extrabold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition-transform shadow-md"
        >
          <Instagram className="w-3.5 h-3.5 text-black" />
          <span>Direct Oficial</span>
        </a>
      </div>
    </div>
  );
};
