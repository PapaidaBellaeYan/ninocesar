/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { ChatSection } from './components/ChatSection.tsx';
import { AgendaCalendarSection } from './components/AgendaCalendarSection.tsx';
import { FormatsSection } from './components/FormatsSection.tsx';
import { RepertoireSection } from './components/RepertoireSection.tsx';
import { FooterSection } from './components/FooterSection.tsx';
import { MobileQuickBar } from './components/MobileQuickBar.tsx';

export default function App() {
  const [activePrompt, setActivePrompt] = useState<string | undefined>(undefined);
  const [promptNonce, setPromptNonce] = useState(0);

  const scrollToChat = () => {
    const el = document.getElementById('chat-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToCalendar = () => {
    const el = document.getElementById('agenda-calendario');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sendPromptToChat = (promptText: string) => {
    setActivePrompt(promptText);
    setPromptNonce((n) => n + 1);
    scrollToChat();
  };

  const handleSelectFormat = (formatQuery: string) => {
    sendPromptToChat(formatQuery);
  };

  const handleAskAboutSong = (songTitle: string) => {
    sendPromptToChat(`Poderia me falar mais sobre a canção "${songTitle}" no repertório do cantor Nino César?`);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200 pb-16 md:pb-0">
      {/* Fixed top navigation */}
      <Navbar onOpenCalendar={scrollToCalendar} />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <HeroSection onScrollToChat={scrollToChat} onScrollToCalendar={scrollToCalendar} />

        {/* 2. Seção do Chat Inteligente em Destaque ("Nino AI - Assessoria Executiva") */}
        <ChatSection initialPrompt={activePrompt} promptKey={promptNonce} />

        {/* 3. Calendário Mensal Interativo de Agenda */}
        <AgendaCalendarSection onSendToAssistant={sendPromptToChat} />

        {/* 4. Seção de Formatos de Apresentação (2 Cards elegantes) */}
        <FormatsSection onSelectFormat={handleSelectFormat} />

        {/* 5. Seção de Vídeos e Repertório (Portfólio com 2 embeds do YouTube e 5 louvores) */}
        <RepertoireSection onAskAboutSong={handleAskAboutSong} />

        {/* 6. Rodapé e Fechamento (CTA Final para fechar no Instagram Oficial) */}
        <FooterSection onScrollToChat={scrollToChat} />
      </main>

      {/* Floating Bottom Action Bar for Mobile Devices */}
      <MobileQuickBar onOpenChat={scrollToChat} />
    </div>
  );
}
