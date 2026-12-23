import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Instagram, Sparkles, Check, Copy, ArrowUpRight, RefreshCw, MessageSquare } from 'lucide-react';
import avatarImg from '../assets/images/nino_cesar_official.jpg';
import { trackGtagEvent } from '../utils/analytics';

interface Message {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  timestamp: string;
}

const INITIAL_BOT_MESSAGE: Message = {
  id: 'init-msg',
  role: 'assistant',
  content: 'Olá. Seja muito bem-vindo(a) à assessoria digital de Nino César (NC Produções). Estou à disposição para apresentar os formatos de apresentação e auxiliar na consulta de datas para o seu evento ou igreja. Como posso ajudá-lo(a)?',
  timestamp: 'Agora',
};

const SUGGESTIONS = [
  'Como funciona para agendar?',
  'Formatos: Banda Completa vs. Solo',
  'Quero consultar uma data',
];

interface ChatSectionProps {
  initialPrompt?: string;
  promptKey?: number;
}

export const ChatSection: React.FC<ChatSectionProps> = ({ initialPrompt, promptKey }) => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_BOT_MESSAGE]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isFirstRender = useRef(true);
  const hasTrackedLeadRef = useRef(false);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    if (initialPrompt) {
      sendMessage(initialPrompt);
    }
  }, [initialPrompt, promptKey]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    if (!hasTrackedLeadRef.current) {
      hasTrackedLeadRef.current = true;
      trackGtagEvent('generate_lead');
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputText('');
    setLoading(true);

    try {
      // Map to API format
      const payload = {
        messages: newMessages.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          content: m.content,
        })),
      };

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Erro na resposta: ${res.statusText}`);
      }

      const data = await res.json();
      const botReply: Message = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Olá. Ocorreu uma instabilidade momentânea. Por gentileza, entre em contato diretamente pelo Instagram oficial @cantorninocesar.',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err) {
      console.error('Falha ao comunicar com Nino AI:', err);
      const fallbackReply: Message = {
        id: `bot-fallback-${Date.now()}`,
        role: 'assistant',
        content: 'Olá. Para agilizar a sua consulta de agenda junto à NC Produções, por gentileza envie uma mensagem pelo Direct do Instagram oficial: https://www.instagram.com/cantorninocesar (@cantorninocesar), informando a cidade, a data prevista e o formato desejado (Banda Completa ou Solo).',
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputText);
  };

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const resetChat = () => {
    setMessages([INITIAL_BOT_MESSAGE]);
  };

  // Render text with clickable links
  const renderMessageContent = (content: string) => {
    // Regex to detect links
    const parts = content.split(/(https?:\/\/[^\s]+)/g);
    return parts.map((part, index) => {
      if (part.startsWith('http://') || part.startsWith('https://')) {
        const isInstagram = part.includes('instagram.com');
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-amber-300 underline decoration-amber-400/60 hover:text-amber-200 transition-colors bg-amber-500/10 px-1.5 py-0.5 rounded mx-0.5"
          >
            {isInstagram && <Instagram className="w-3.5 h-3.5 inline text-amber-400" />}
            {part.replace('https://', '')}
            <ArrowUpRight className="w-3 h-3 inline" />
          </a>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <section id="chat-section" className="py-16 sm:py-20 relative bg-[#0e0e11] border-y border-amber-500/15">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.06)_0,transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        {/* Section Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Atendimento Imediato 24h • NC Produções</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-serif-gold mb-3">
            Nino AI - Assessoria Executiva
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-xl mx-auto">
            Tire dúvidas sobre disponibilidade de datas, logística, cachê e formatos de apresentação em tempo real com o assessor digital do cantor.
          </p>
        </div>

        {/* Chat Card Container */}
        <div className="rounded-2xl border border-amber-500/30 bg-[#141418] shadow-2xl overflow-hidden flex flex-col h-[580px] sm:h-[620px]">
          
          {/* Chat Top Header */}
          <div className="px-4 sm:px-6 py-3.5 bg-gradient-to-r from-[#17171d] via-[#1a1a22] to-[#17171d] border-b border-amber-500/20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-amber-400/60 shadow-sm">
                  <img
                    src={avatarImg}
                    alt="Nino AI"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#17171d] rounded-full" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm sm:text-base text-white">Nino AI</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5 text-amber-400" /> Oficial
                  </span>
                </div>
                <p className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Assessor Digital da NC Produções • Resposta Instantânea
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={resetChat}
                title="Reiniciar conversa"
                className="p-2 rounded-lg text-zinc-400 hover:text-amber-300 hover:bg-zinc-800 transition-colors"
                aria-label="Reiniciar conversa"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <a
                href="https://www.instagram.com/cantorninocesar"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-all"
              >
                <Instagram className="w-3.5 h-3.5 text-amber-400" />
                <span>Instagram Oficial</span>
              </a>
            </div>
          </div>

          {/* Messages Area */}
          <div
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-gradient-to-b from-[#121216] via-[#101013] to-[#0c0c0e]"
          >
            {messages.map((message) => {
              const isAssistant = message.role === 'assistant';
              return (
                <div
                  key={message.id}
                  className={`flex items-start gap-3 ${
                    isAssistant ? 'justify-start' : 'justify-end'
                  }`}
                >
                  {isAssistant && (
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-500/40 shrink-0 mt-1 shadow-sm">
                      <img
                        src={avatarImg}
                        alt="Nino César Assessor"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-md ${
                      isAssistant
                        ? 'bg-[#1a1a20] border border-amber-500/20 text-zinc-200 rounded-tl-sm'
                        : 'bg-gradient-to-r from-amber-600 to-amber-700 text-white rounded-tr-sm font-medium shadow-amber-900/20'
                    }`}
                  >
                    <div className="whitespace-pre-wrap font-sans">
                      {renderMessageContent(message.content)}
                    </div>

                    <div className="mt-2 flex items-center justify-between gap-3 text-[10px] text-zinc-400 pt-1 border-t border-zinc-700/30">
                      <span>{message.timestamp}</span>
                      {isAssistant && (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => copyToClipboard(message.content, message.id)}
                            className="hover:text-amber-300 transition-colors flex items-center gap-1 cursor-pointer"
                            title="Copiar mensagem"
                          >
                            {copiedId === message.id ? (
                              <>
                                <Check className="w-3 h-3 text-emerald-400" />
                                <span className="text-emerald-400">Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3 h-3" />
                                <span>Copiar</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {!isAssistant && (
                    <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0 mt-1 text-zinc-300">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex items-start gap-3 justify-start">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-amber-500/40 shrink-0 mt-1">
                  <img
                    src={avatarImg}
                    alt="Nino AI"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-[#1a1a20] border border-amber-500/20 text-zinc-300 rounded-2xl rounded-tl-sm px-4 py-3 text-sm flex items-center gap-2">
                  <span className="text-xs text-amber-300/90 font-medium">Nino AI está digitando</span>
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="px-4 py-2 bg-[#121217] border-t border-zinc-800/80 overflow-x-auto no-scrollbar flex items-center gap-2">
            <span className="text-[11px] text-zinc-400 uppercase tracking-wider font-semibold shrink-0 flex items-center gap-1">
              <MessageSquare className="w-3 h-3 text-amber-400" /> Sugestões:
            </span>
            {SUGGESTIONS.map((suggestion, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSuggestionClick(suggestion)}
                disabled={loading}
                className="whitespace-nowrap px-3 py-1 rounded-full text-xs font-medium text-amber-300/90 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 shrink-0 cursor-pointer"
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Chat Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 sm:p-4 bg-[#141419] border-t border-amber-500/20 flex items-center gap-2 sm:gap-3"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Digite sua dúvida sobre a agenda do Nino César..."
              disabled={loading}
              className="flex-1 bg-zinc-900 border border-zinc-700/80 focus:border-amber-400 rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-400 transition-all disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || loading}
              className="gold-button-gradient text-black font-bold px-4 sm:px-5 py-3 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-95 shadow-md shadow-amber-500/20 transition-all flex items-center gap-2 shrink-0 cursor-pointer"
              aria-label="Enviar mensagem"
            >
              <Send className="w-4 h-4 text-black" />
              <span className="hidden sm:inline text-xs uppercase tracking-wider font-extrabold">Enviar</span>
            </button>
          </form>

        </div>

        {/* Direct Callout below chat */}
        <div className="mt-4 p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <Instagram className="w-5 h-5 text-amber-400 shrink-0" />
            <span className="text-xs sm:text-sm text-zinc-300">
              Quer fechar a data agora? Chame a produção pelo Direct oficial:
            </span>
          </div>
          <a
            href="https://www.instagram.com/cantorninocesar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-amber-300 hover:text-amber-200 underline decoration-amber-400/50 flex items-center gap-1"
          >
            Instagram @cantorninocesar
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </section>
  );
};
