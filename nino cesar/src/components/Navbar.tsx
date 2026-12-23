import React, { useState, useEffect } from 'react';
import { Calendar, Instagram, Music, Sparkles, Menu, X, ArrowUpRight } from 'lucide-react';
import avatarImg from '../assets/images/nino_cesar_official.jpg';

interface NavbarProps {
  onOpenCalendar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCalendar }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-amber-500/20 py-3 shadow-xl shadow-black/50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a
            href="#topo"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('topo');
            }}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-400/50 shadow-md shadow-amber-500/20 group-hover:border-amber-400 transition-colors">
                <img
                  src={avatarImg}
                  alt="Nino César"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#0a0a0a] rounded-full" />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-bold tracking-wider font-serif-gold text-zinc-100 group-hover:text-amber-400 transition-colors">
                NINO CÉSAR
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-amber-400/90 flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" /> NC Produções
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollTo('topo')}
              className="text-sm text-zinc-300 hover:text-amber-400 transition-colors font-medium"
            >
              Início
            </button>
            <button
              onClick={() => scrollTo('chat-section')}
              className="text-sm text-amber-300 hover:text-amber-200 transition-colors font-medium flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Nino AI (Assessor)
            </button>
            <button
              onClick={() => scrollTo('formatos')}
              className="text-sm text-zinc-300 hover:text-amber-400 transition-colors font-medium"
            >
              Formatos de Show
            </button>
            <button
              onClick={() => scrollTo('repertorio')}
              className="text-sm text-zinc-300 hover:text-amber-400 transition-colors font-medium flex items-center gap-1"
            >
              <Music className="w-3.5 h-3.5" />
              Vídeos & Repertório
            </button>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenCalendar}
              className="px-4 py-2 rounded-full text-xs font-semibold text-amber-200 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              Consultar Agenda
            </button>
            <a
              href="https://www.instagram.com/cantorninocesar"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-full text-xs font-bold text-black gold-button-gradient hover:opacity-95 shadow-md shadow-amber-500/20 transition-all flex items-center gap-1.5"
            >
              <Instagram className="w-3.5 h-3.5 text-black" />
              <span>@cantorninocesar</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://www.instagram.com/cantorninocesar"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Nino César"
              className="p-2 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Abrir menu"
              className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-amber-400"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 pb-4 border-t border-zinc-800 bg-[#0e0e10]/95 backdrop-blur-xl rounded-2xl p-4 shadow-2xl border border-amber-500/20 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-3">
              <button
                onClick={() => scrollTo('topo')}
                className="text-left py-2 px-3 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800/60 hover:text-amber-400"
              >
                Início
              </button>
              <button
                onClick={() => scrollTo('chat-section')}
                className="text-left py-2 px-3 rounded-lg text-sm font-medium text-amber-300 bg-amber-500/10 border border-amber-500/20 flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Nino AI - Assessor Executivo
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-semibold">
                  Online
                </span>
              </button>
              <button
                onClick={() => scrollTo('agenda-calendario')}
                className="text-left py-2 px-3 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800/60 hover:text-amber-400 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4 text-amber-400" />
                Calendário de Agenda
              </button>
              <button
                onClick={() => scrollTo('formatos')}
                className="text-left py-2 px-3 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800/60 hover:text-amber-400"
              >
                Formatos de Apresentação (Banda vs Solo)
              </button>
              <button
                onClick={() => scrollTo('repertorio')}
                className="text-left py-2 px-3 rounded-lg text-sm font-medium text-zinc-200 hover:bg-zinc-800/60 hover:text-amber-400 flex items-center gap-2"
              >
                <Music className="w-4 h-4 text-amber-400" />
                Vídeos & Repertório Oficial
              </button>
              <div className="pt-2 border-t border-zinc-800/80 flex flex-col gap-2">
                <a
                  href="https://www.instagram.com/cantorninocesar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-xl text-center text-xs font-bold text-black gold-button-gradient shadow-md flex items-center justify-center gap-2"
                >
                  <Instagram className="w-4 h-4" />
                  Chamar no Direct Oficial (@cantorninocesar)
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
