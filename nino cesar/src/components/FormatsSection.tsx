import React from 'react';
import { Users, User, CheckCircle2, Sparkles, ArrowRight, Music4, Mic, Volume2, Shield } from 'lucide-react';

interface FormatsSectionProps {
  onSelectFormat: (formatName: string) => void;
}

export const FormatsSection: React.FC<FormatsSectionProps> = ({ onSelectFormat }) => {
  return (
    <section id="formatos" className="py-20 sm:py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-amber-500/5 blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Estrutura & Flexibilidade Musical</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif-gold mb-4">
            Formatos de Apresentação
          </h2>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            Desenvolvidos para atender com excelência técnica, unção e flexibilidade desde grandes congressos municipais até cultos intimistas.
          </p>
        </div>

        {/* 2 Elegant Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Card 1: Nino César e Banda Completa */}
          <div className="relative group rounded-3xl p-1 bg-gradient-to-b from-amber-500/40 via-amber-700/20 to-zinc-900 shadow-2xl transition-all duration-300 hover:scale-[1.01]">
            <div className="rounded-[22px] bg-[#121217] p-6 sm:p-8 h-full flex flex-col justify-between border border-amber-500/20">
              
              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Mais Procurado para Congressos
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner">
                    <Users className="w-6 h-6" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif-gold mb-3">
                  Nino César e Banda Completa
                </h3>

                <p className="text-sm text-amber-200/90 font-medium mb-6 bg-amber-500/10 border-l-2 border-amber-400 p-3 rounded-r-lg">
                  <strong>Ideal para:</strong> grandes eventos, congressos, cruzadas, aniversários de cidades e grandes igrejas (estrutura musical completa).
                </p>

                {/* Features list */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Equipe musical completa:</strong> Bateria, Baixo, Guitarras, Teclados e Backing Vocals afinados.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Atmosfera congregacional potente:</strong> Dinâmica de adoração ao vivo com arranjos vibrantes.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Rider técnico e mapa de palco:</strong> Suporte prévio com a equipe de som e produção local.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Repertório autoral expandido:</strong> Ministrações completas com louvores de grande impacto.
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-6 border-t border-zinc-800">
                <button
                  onClick={() => onSelectFormat('Quero consultar a agenda no formato Nino César e Banda Completa')}
                  className="w-full gold-button-gradient text-black font-extrabold text-sm py-4 rounded-xl shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Music4 className="w-4 h-4 text-black" />
                  <span>Consultar Data com Banda Completa</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </button>
              </div>

            </div>
          </div>

          {/* Card 2: Formato Solo / Acústico / Playback */}
          <div className="relative group rounded-3xl p-1 bg-gradient-to-b from-zinc-700/40 via-zinc-800/20 to-zinc-900 shadow-xl transition-all duration-300 hover:scale-[1.01]">
            <div className="rounded-[22px] bg-[#121217] p-6 sm:p-8 h-full flex flex-col justify-between border border-zinc-700/30">
              
              <div>
                {/* Header Badge & Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-bold uppercase tracking-wider">
                    <Mic className="w-3.5 h-3.5 text-amber-400" />
                    Logística Ágil & Flexível
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-zinc-800/80 border border-zinc-700 flex items-center justify-center text-amber-400 shadow-inner">
                    <User className="w-6 h-6" />
                  </div>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif-gold mb-3">
                  Formato Solo / Acústico / Playback
                </h3>

                <p className="text-sm text-zinc-300 font-medium mb-6 bg-zinc-800/60 border-l-2 border-zinc-400 p-3 rounded-r-lg">
                  <strong>Ideal para:</strong> cultos especiais, igrejas menores, conferências intimistas e eventos cristãos.
                </p>

                {/* Features list */}
                <div className="space-y-3 mb-8">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Logística simplificada:</strong> Menor custo de passagens, translado e hospedagem para qualquer cidade.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Momento intimista e testemunho:</strong> Proximidade especial com a membresia e liderança.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Áudios e playbacks originais:</strong> Trilhas masterizadas em alta definição de estúdio.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-zinc-300">
                      <strong>Excelente viabilidade financeira:</strong> Adequado para orçamentos de congregações locais.
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom CTA */}
              <div className="pt-6 border-t border-zinc-800">
                <button
                  onClick={() => onSelectFormat('Quero consultar a agenda no Formato Solo / Playback')}
                  className="w-full bg-zinc-800 hover:bg-zinc-700 text-amber-200 font-bold text-sm py-4 rounded-xl border border-amber-500/30 hover:border-amber-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4 text-amber-400" />
                  <span>Consultar Formato Solo / Playback</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
