import React from 'react';
import { Youtube, Music, Play, Sparkles, Disc3, ArrowUpRight, Flame } from 'lucide-react';

interface RepertoireSectionProps {
  onAskAboutSong: (songName: string) => void;
}

const FEATURED_SONGS = [
  {
    title: 'Ilusões',
    tag: 'Sucesso Autoral',
    description: 'Um louvor profundo sobre prioridades espirituais, o valor da presença de Deus e a superação das aparências passageiras.',
    highlight: true,
  },
  {
    title: 'Espere Fique Firme',
    tag: 'Fé & Perseverança',
    description: 'Mensagem profética de ânimo e confiança para quem está atravessando vales e desertos espirituais.',
    highlight: false,
  },
  {
    title: 'Não Chores, Jesus Está Vendo Tudo',
    tag: 'Consolo & Cura',
    description: 'Canção de esperança e acolhimento para momentos de dor e aflição, lembrando o cuidado incansável de Cristo.',
    highlight: false,
  },
  {
    title: 'Não Vou Negar',
    tag: 'Entrega Total',
    description: 'Declaração sincera de renúncia, amor a Cristo e compromisso inegociável com a fé do Evangelho.',
    highlight: true,
  },
  {
    title: 'Minhas Dores',
    tag: 'Oração Cantada',
    description: 'Um clamor visceral que conecta a alma fragilizada à cura e redenção que só Jesus pode proporcionar.',
    highlight: false,
  },
];

export const RepertoireSection: React.FC<RepertoireSectionProps> = ({ onAskAboutSong }) => {
  return (
    <section id="repertorio" className="py-20 sm:py-24 relative bg-[#0c0c0e] border-t border-amber-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold mb-4">
            <Youtube className="w-4 h-4 text-red-500" />
            <span>Canal Oficial no YouTube</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif-gold mb-4">
            Vídeos & Repertório em Destaque
          </h2>
          <p className="text-base sm:text-lg text-zinc-300">
            Conheça as ministrações e composições autorais que têm impactado congregações por onde o cantor Nino César passa.
          </p>
        </div>

        {/* Embedded Videos Grid (Lado a Lado) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Video 1: Ilusões */}
          <div className="flex flex-col rounded-2xl overflow-hidden border border-amber-500/30 bg-[#141418] shadow-2xl group">
            <div className="p-4 sm:p-5 bg-gradient-to-r from-zinc-900 to-[#18181f] border-b border-amber-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                  <Play className="w-4 h-4 fill-amber-400" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Nino César - Ilusões</h3>
                  <p className="text-xs text-amber-300/80">Clipe Oficial / Ministração</p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded-full">
                YouTube Oficial
              </span>
            </div>

            <div className="relative w-full aspect-video bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/Rg7H-g8hNR4"
                title="Nino César - Ilusões (Vídeo Oficial)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="p-4 bg-zinc-900/60 flex items-center justify-between text-xs text-zinc-400 border-t border-zinc-800">
              <span className="italic">"Louvor autoral de reflexão e maturidade espiritual"</span>
              <button
                onClick={() => onAskAboutSong('Ilusões')}
                className="text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Consultar no Chat</span>
                <Sparkles className="w-3 h-3 text-amber-400" />
              </button>
            </div>
          </div>

          {/* Video 2: Não Vou Negar */}
          <div className="flex flex-col rounded-2xl overflow-hidden border border-amber-500/30 bg-[#141418] shadow-2xl group">
            <div className="p-4 sm:p-5 bg-gradient-to-r from-zinc-900 to-[#18181f] border-b border-amber-500/20 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="p-2 rounded-lg bg-amber-500/15 text-amber-400">
                  <Play className="w-4 h-4 fill-amber-400" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-white">Nino César - Não Vou Negar</h3>
                  <p className="text-xs text-amber-300/80">Clipe Oficial / Ministração</p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-zinc-400 bg-zinc-800 px-2.5 py-1 rounded-full">
                YouTube Oficial
              </span>
            </div>

            <div className="relative w-full aspect-video bg-black">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/4r8uty8pCBY"
                title="Nino César - Não Vou Negar (Vídeo Oficial)"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="p-4 bg-zinc-900/60 flex items-center justify-between text-xs text-zinc-400 border-t border-zinc-800">
              <span className="italic">"Canção de entrega, compromisso e adoração a Deus"</span>
              <button
                onClick={() => onAskAboutSong('Não Vou Negar')}
                className="text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <span>Consultar no Chat</span>
                <Sparkles className="w-3 h-3 text-amber-400" />
              </button>
            </div>
          </div>

        </div>

        {/* Louvores em Destaque List */}
        <div className="mb-14">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-serif-gold flex items-center gap-2">
              <Disc3 className="w-5 h-5 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
              Principais Louvores Autorais
            </h3>
            <span className="text-xs text-amber-400/90 font-medium">Repertório Marcante</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURED_SONGS.map((song, index) => (
              <div
                key={index}
                className={`p-5 rounded-2xl border transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between ${
                  song.highlight
                    ? 'bg-gradient-to-br from-[#1a1710] to-[#141418] border-amber-500/40 shadow-lg shadow-amber-950/20'
                    : 'bg-[#141418] border-zinc-800 hover:border-amber-500/30'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      {song.tag}
                    </span>
                    {song.highlight && (
                      <span className="flex items-center gap-1 text-[10px] text-amber-300 font-bold bg-amber-500/20 px-2 py-0.5 rounded-full">
                        <Flame className="w-3 h-3 text-amber-400" /> Destaque
                      </span>
                    )}
                  </div>

                  <h4 className="text-lg font-bold text-white mb-2 font-serif-gold">
                    "{song.title}"
                  </h4>
                  <p className="text-xs text-zinc-300 leading-relaxed mb-4">
                    {song.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-zinc-800/80 flex items-center justify-between">
                  <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                    <Music className="w-3 h-3 text-amber-400" /> Autoria: Nino César
                  </span>
                  <button
                    onClick={() => onAskAboutSong(song.title)}
                    className="text-xs font-semibold text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Perguntar</span>
                    <Sparkles className="w-3 h-3 text-amber-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* YouTube Channel Button CTA */}
        <div className="text-center">
          <a
            href="https://www.youtube.com/@ninocesaroficial"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl text-sm sm:text-base font-bold text-white bg-red-600 hover:bg-red-700 shadow-xl shadow-red-900/30 hover:shadow-red-800/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Youtube className="w-6 h-6 text-white" />
            <span>Acessar Canal Oficial no YouTube (@ninocesaroficial)</span>
            <ArrowUpRight className="w-4 h-4 text-white" />
          </a>
        </div>

      </div>
    </section>
  );
};
