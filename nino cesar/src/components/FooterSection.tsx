import React from 'react';
import { Instagram, Youtube, Sparkles, ArrowUpRight, Calendar, Heart, ShieldCheck } from 'lucide-react';
import avatarImg from '../assets/images/nino_cesar_official.jpg';

interface FooterSectionProps {
  onScrollToChat: () => void;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ onScrollToChat }) => {
  return (
    <footer className="relative bg-[#070709] border-t border-amber-500/20 pt-16 sm:pt-20 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-amber-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* High Conversion Final CTA Card */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#181611] via-[#121217] to-[#0d0d10] border border-amber-500/30 shadow-2xl text-center mb-16 relative overflow-hidden">
          {/* Subtle gold badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-bold tracking-wide mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Garanta a Data da sua Cidade ou Congresso</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-serif-gold mb-6 max-w-2xl mx-auto leading-tight">
            Pronto para Levar essa Bênção para a sua Igreja?
          </h2>

          <p className="text-base sm:text-lg text-zinc-300 max-w-xl mx-auto mb-10 leading-relaxed">
            Nossa equipe executiva e o cantor Nino César estão à disposição para alinhar os detalhes e formalizar a data do seu evento com total transparência e carinho.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            {/* Primary Instagram Direct Button */}
            <a
              href="https://www.instagram.com/cantorninocesar"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto gold-button-gradient text-black font-extrabold px-8 py-4 rounded-xl shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 text-sm sm:text-base"
            >
              <Instagram className="w-5 h-5 text-black" />
              <span>Finalizar Contrato no Direct</span>
              <ArrowUpRight className="w-4 h-4 text-black" />
            </a>

            {/* Chat Assistant CTA */}
            <button
              onClick={onScrollToChat}
              className="w-full sm:w-auto px-6 py-4 rounded-xl text-sm sm:text-base font-bold text-amber-200 bg-zinc-900 border border-amber-500/30 hover:border-amber-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Consultar com Nino AI</span>
            </button>
          </div>

          <p className="mt-6 text-xs text-zinc-400">
            Instagram Oficial: <span className="text-amber-400 font-semibold">@cantorninocesar</span> • Atendimento rápido via Direct
          </p>
        </div>

        {/* Footer Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-zinc-800/80">
          
          {/* Brand Info */}
          <div className="md:col-span-6 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-400/50">
                <img
                  src={avatarImg}
                  alt="Nino César"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <span className="text-lg font-bold font-serif-gold text-white block">
                  NINO CÉSAR
                </span>
                <span className="text-xs text-amber-400 font-semibold">
                  NC Produções
                </span>
              </div>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed max-w-sm mb-4">
              Ministério de louvor e adoração pautado em autenticidade extraordinária, igualdade, transparência e maturidade espiritual que tocam vidas.
            </p>

            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Produção Executiva Oficial
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Heart className="w-3.5 h-3.5 text-amber-400" /> Brasil
              </span>
            </div>
          </div>

          {/* Social Channels */}
          <div className="md:col-span-3 flex flex-col items-start md:items-start">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-serif-gold">
              Canais Oficiais
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.instagram.com/cantorninocesar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-300 hover:text-amber-400 flex items-center gap-2 transition-colors"
              >
                <Instagram className="w-4 h-4 text-amber-400" />
                <span>Instagram: @cantorninocesar</span>
              </a>
              <a
                href="https://www.youtube.com/@ninocesaroficial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-300 hover:text-red-400 flex items-center gap-2 transition-colors"
              >
                <Youtube className="w-4 h-4 text-red-500" />
                <span>YouTube: @ninocesaroficial</span>
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-3 flex flex-col items-start md:items-start">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-serif-gold">
              Formatos & Agendas
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-zinc-400">
              <button
                onClick={() => onScrollToChat()}
                className="text-left hover:text-amber-300 transition-colors cursor-pointer"
              >
                • Nino César e Banda Completa
              </button>
              <button
                onClick={() => onScrollToChat()}
                className="text-left hover:text-amber-300 transition-colors cursor-pointer"
              >
                • Formato Solo / Playback
              </button>
              <button
                onClick={() => onScrollToChat()}
                className="text-left hover:text-amber-300 transition-colors cursor-pointer"
              >
                • Qualificação de Datas com Nino AI
              </button>
            </div>
          </div>

        </div>

        {/* Copyright notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-400">
          <p>
            © {new Date().getFullYear()} Nino César • NC Produções. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1.5">
            <span>Desenvolvido com assessoria de IA de alta conversão</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
