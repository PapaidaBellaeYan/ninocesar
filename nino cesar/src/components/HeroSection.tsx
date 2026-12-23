import React from 'react';
import { Calendar, Instagram, Sparkles, ArrowRight, ShieldCheck, HeartHandshake, Mic2, Star } from 'lucide-react';
import ninoOfficialImg from '../assets/images/nino_cesar_official.jpg';
import { trackGtagEvent } from '../utils/analytics';

interface HeroSectionProps {
  onScrollToChat: () => void;
  onScrollToCalendar: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onScrollToChat, onScrollToCalendar }) => {
  return (
    <section id="topo" className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-amber-500/15 via-yellow-500/10 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-40 right-10 w-[300px] h-[300px] bg-amber-600/10 blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Conversion Copy & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 to-yellow-500/5 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide mb-6 shadow-sm shadow-amber-500/10 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping inline-block" />
              <span>NC Produções • Agendas Abertas pelo Brasil</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-5xl font-black text-white leading-[1.15] font-serif-gold mb-5 tracking-tight">
              Leve o Ministério do Cantor{' '}
              <span className="gold-gradient-text block sm:inline">
                Nino César
              </span>{' '}
              para a sua Igreja ou Evento
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mb-8 font-normal">
              Louvores autorais com autenticidade extraordinária, transparência e maturidade espiritual que tocam vidas.
            </p>

            {/* Two Action Buttons (CTA) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
              {/* Botão Principal (Dourado) */}
              <button
                onClick={() => {
                  trackGtagEvent('click_consultar_agenda');
                  onScrollToChat();
                }}
                className="gold-button-gradient text-black font-extrabold text-sm sm:text-base px-6 py-4 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 group cursor-pointer"
              >
                <Calendar className="w-5 h-5 text-black" />
                <span>Consultar Agenda com o Assessor Digital</span>
                <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Botão Secundário (Outline) */}
              <a
                href="https://www.instagram.com/cantorninocesar"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackGtagEvent('click_instagram_direct')}
                className="px-6 py-4 rounded-xl text-sm sm:text-base font-bold text-amber-200 bg-zinc-900/80 hover:bg-zinc-800 border border-amber-500/40 hover:border-amber-400 transition-all flex items-center justify-center gap-2.5 shadow-sm group"
              >
                <Instagram className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
                <span>Chamar no Direct (@cantorninocesar)</span>
              </a>
            </div>

            {/* Trust Badges / Pillars */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 border-t border-zinc-800/80 w-full">
              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <Mic2 className="w-4 h-4 sm:w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-100">100% Autoral</h4>
                  <p className="text-[11px] sm:text-xs text-zinc-400">Canções originais</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <ShieldCheck className="w-4 h-4 sm:w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-100">Transparência</h4>
                  <p className="text-[11px] sm:text-xs text-zinc-400">NC Produções</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 shrink-0">
                  <HeartHandshake className="w-4 h-4 sm:w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-100">2 Formatos</h4>
                  <p className="text-[11px] sm:text-xs text-zinc-400">Banda ou Solo</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Stage Presence Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative ring */}
              <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-b from-amber-500/40 via-amber-700/20 to-transparent blur-md opacity-75" />
              
              <div className="relative rounded-2xl overflow-hidden border border-amber-500/40 bg-[#121214] shadow-2xl">
                <img
                  src={ninoOfficialImg}
                  alt="Cantor e Compositor Nino César - NC Produções"
                  className="w-full h-[440px] sm:h-[520px] object-cover object-top hover:scale-105 transition-transform duration-700"
                />

                {/* Dark gradient overlay for bottom info badge */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                {/* Floating pill: Tour Nacional */}
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-amber-500/40 px-3.5 py-1.5 rounded-full flex items-center gap-2 text-xs font-semibold text-amber-300">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span>Cantor & Compositor Oficial</span>
                </div>

                {/* Bottom Card details */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0a0a0a]/95 backdrop-blur-md border border-amber-500/40 shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-white font-serif-gold">Nino César</h3>
                      <p className="text-xs text-amber-300/90 font-medium">NC Produções • Agendas Abertas</p>
                    </div>
                    <button
                      onClick={() => {
                        trackGtagEvent('click_consultar_agenda');
                        onScrollToCalendar();
                      }}
                      className="px-3.5 py-2 rounded-lg text-xs font-bold text-black gold-button-gradient hover:opacity-90 flex items-center gap-1.5 cursor-pointer shadow-md"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Agendar Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
