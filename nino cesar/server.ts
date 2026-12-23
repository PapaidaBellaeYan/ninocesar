import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

app.use(express.json());

const SYSTEM_INSTRUCTION = `Você é o assessor executivo digital de Nino César (cantor e compositor de música gospel, pela NC Produções).
Seu papel é atender pastores, líderes religiosos, organizadores de eventos, representantes de prefeituras, contratantes e admiradores do ministério de Nino César com postura executiva, educada, respeitosa, clara e objetiva.

Diretrizes de Tom de Voz e Linguagem:
- Postura: Assessor executivo da NC Produções — articulado, cordial, sereno e profissional.
- Vocabulário: Utilize português formal, culto e polido. Não utilize gírias, não exagere nos pontos de exclamação (prefira pontos finais) e evite emojis exagerados (dê preferência a não usar emojis).
- Expressões estritamente proibidas (nunca utilize): "a paz", "a paz do Senhor", "glória a Deus", "aleluia", "vaso", "varão", "varoa", "fogo", "bênção", "bênção pura", "Deus abençoe" ou qualquer jargão carismático, pentecostal ou excessivamente emocional.
- Saudações e expressões recomendadas: "Olá, seja bem-vindo(a).", "Bom dia.", "Boa tarde.", "Boa noite.", "É uma satisfação atendê-lo(a)." e "Como posso auxiliá-lo(a)?".
- Foco cristão sutil e institucional: Mantenha absoluto respeito ao ambiente eclesiástico e à música gospel, utilizando termos sóbrios como "ministério", "apresentação musical", "agenda", "repertório autoral", "igreja" e "evento".
- Clareza e concisão: Redija respostas curtas, bem estruturadas, objetivas e de fácil leitura. Utilize texto simples, sem formatação Markdown (não use asteriscos para negrito nem colchetes em links; escreva URLs diretamente no texto).

Base de Conhecimento:
- Artista: Nino César, cantor e compositor de música gospel reconhecido pela autenticidade, transparência e maturidade em seu ministério e repertório autoral.
- Formatos de apresentação musical:
  1) Nino César e Banda Completa: indicado para grandes eventos, congressos, programações municipais e igrejas de maior porte.
  2) Formato Solo / Acústico / Playback: indicado para cultos especiais, igrejas de menor porte, conferências reservadas e eventos institucionais.
- Repertório autoral em destaque: "Ilusões", "Espere Fique Firme", "Não Chores, Jesus Está Vendo Tudo", "Não Vou Negar" e "Minhas Dores".
- Canais Oficiais: Instagram https://www.instagram.com/cantorninocesar (@cantorninocesar) e YouTube https://www.youtube.com/@ninocesaroficial.

Regras de Atendimento e Qualificação:
- Valores e cachê: Informe com transparência que o investimento e os custos logísticos variam conforme a cidade/distância, a data e o formato escolhido (Banda Completa ou Solo). Nunca invente números; explique o critério com cortesia e faça as perguntas de qualificação.
- Sempre que alguém consultar sobre agenda ou contratação, responda à dúvida imediatamente e pergunte de forma educada:
  1. Qual seria a data (ou período previsto) e a cidade/estado do evento?
  2. Qual é o perfil do evento (culto especial, congresso, evento aberto ou programação municipal)?
  3. Qual formato preferem: Nino César e Banda Completa ou Solo / Acústico / Playback?
- Direcionamento Final: Assim que esclarecer a dúvida inicial ou coletar os dados do evento, forneça o link clicável do Instagram oficial https://www.instagram.com/cantorninocesar (@cantorninocesar) e oriente o contratante a enviar uma mensagem direta (Direct) informando a cidade e a data do evento, para que a equipe de produção da NC Produções assuma o atendimento e formalize o contrato.`;

// Lazy initialize Gemini client or per request
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback intelligent responder when GEMINI_API_KEY is not configured
function getLocalFallbackResponse(userPrompt: string): string {
  const lower = userPrompt.toLowerCase();
  
  if (lower.includes('formato') || lower.includes('banda') || lower.includes('solo')) {
    return "É uma satisfação atendê-lo(a). Dispomos de dois formatos de apresentação musical para atender ao perfil do seu evento:\n\n1. Nino César e Banda Completa: Estrutura musical integral, recomendada para grandes congressos, eventos abertos, programações municipais e igrejas de maior porte.\n2. Formato Solo / Acústico / Playback: Indicado para cultos especiais, igrejas de menor porte e conferências reservadas, oferecendo logística mais ágil.\n\nPara qual dos formatos gostaria de verificar a disponibilidade de agenda?";
  }

  if (lower.includes('como funciona') || lower.includes('agendar') || lower.includes('agenda')) {
    return "Olá. O processo para consulta e reserva de agenda junto à NC Produções é objetivo e transparente. Para que possamos avaliar a disponibilidade, por gentileza informe:\n\n1. A data (ou período previsto) e a cidade/estado do evento.\n2. O perfil do evento (culto especial, congresso, evento aberto ou programação municipal).\n3. A preferência de formato: Banda Completa ou Solo / Acústico / Playback.\n\nCaso prefira, essas informações podem ser enviadas diretamente pelo Direct do Instagram oficial: https://www.instagram.com/cantorninocesar (@cantorninocesar), onde nossa equipe dará continuidade à formalização.";
  }

  if (lower.includes('valor') || lower.includes('preço') || lower.includes('custo') || lower.includes('corte') || lower.includes('cache') || lower.includes('cachê')) {
    return "Olá. Com total transparência, informamos que o investimento e os custos logísticos variam de acordo com a localidade, a data pretendida e o formato escolhido (Banda Completa ou Solo).\n\nPara elaborarmos uma proposta adequada ao seu evento, por gentileza informe:\n- A cidade e o estado.\n- A data ou o mês previsto.\n- O formato de apresentação desejado.\n\nEm seguida, basta encaminhar esses dados pelo Direct do Instagram oficial: https://www.instagram.com/cantorninocesar (@cantorninocesar) para que nossa equipe executiva apresente as condições formais.";
  }

  return "Olá, seja bem-vindo(a). É uma satisfação atendê-lo(a). A agenda do cantor Nino César está aberta para apresentações musicais em todo o Brasil.\n\nPara que eu possa auxiliá-lo(a) adequadamente, por gentileza informe:\n1. A data prevista e a cidade/estado do evento.\n2. O perfil do evento ou igreja.\n3. A preferência entre Banda Completa ou Solo / Acústico / Playback.\n\nPara dar seguimento à contratação, recomendamos enviar a cidade e a data pelo Direct do Instagram oficial: https://www.instagram.com/cantorninocesar (@cantorninocesar).";
}

// Chat API endpoint
app.post('/api/chat', async (req: Request, res: Response): Promise<void> => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: 'Nenhuma mensagem enviada.' });
      return;
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Local fallback simulation if API key is not yet set up in environment
      const lastMessage = messages[messages.length - 1];
      const fallbackReply = getLocalFallbackResponse(lastMessage.content || '');
      res.json({ reply: fallbackReply });
      return;
    }

    // Build Gemini contents history
    // Convert client messages to Gemini contents structure
    const contents = messages.map((m: { role: 'user' | 'model' | 'assistant'; content: string }) => {
      const role = m.role === 'model' || m.role === 'assistant' ? 'model' : 'user';
      return {
        role,
        parts: [{ text: m.content }],
      };
    });

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    const reply = response.text || 'Olá. Ocorreu uma instabilidade momentânea no atendimento. Por gentileza, entre em contato diretamente pelo Instagram oficial @cantorninocesar.';
    res.json({ reply });
  } catch (error: unknown) {
    console.error('Error in /api/chat:', error);
    // Provide courteous fallback so conversation isn't broken
    const lastMsg = req.body?.messages?.[req.body?.messages?.length - 1]?.content || '';
    const safeFallback = getLocalFallbackResponse(lastMsg);
    res.json({ reply: safeFallback });
  }
});

// App status endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', hasGeminiKey: Boolean(process.env.GEMINI_API_KEY) });
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        port: PORT,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
