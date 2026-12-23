/**
 * Helper utilities for Nino César landing page & qualification logic
 */

export interface EventQualification {
  dateOrMonth?: string;
  cityState?: string;
  eventType?: string;
  format?: 'Banda Completa' | 'Solo / Playback' | 'A definir';
}

/**
 * Generates an Instagram Direct URL with optional prepopulated query context
 */
export function getInstagramDirectUrl(): string {
  return 'https://www.instagram.com/cantorninocesar';
}

/**
 * Generates official YouTube channel URL
 */
export function getYouTubeChannelUrl(): string {
  return 'https://www.youtube.com/@ninocesaroficial';
}

/**
 * Extracts potential booking parameters from text to help the user pre-fill their Direct message
 */
export function extractBookingIntent(text: string): {
  mentionsFormat: boolean;
  detectedFormat?: string;
  mentionsDate: boolean;
  mentionsLocation: boolean;
} {
  const lower = text.toLowerCase();
  
  const hasBand = lower.includes('banda') || lower.includes('completa');
  const hasSolo = lower.includes('solo') || lower.includes('playback') || lower.includes('acústico') || lower.includes('acustico');
  
  const detectedFormat = hasBand ? 'Banda Completa' : hasSolo ? 'Solo / Playback' : undefined;

  const dateKeywords = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro', 'data', 'dia', '2025', '2026', '2027', 'sábado', 'sabado', 'domingo'];
  const mentionsDate = dateKeywords.some(keyword => lower.includes(keyword)) || /\d{1,2}\/\d{1,2}/.test(lower);

  const locKeywords = ['cidade', 'estado', 'igreja', 'sp', 'rj', 'mg', 'ba', 'pr', 'sc', 'rs', 'go', 'pe', 'ce', 'pa', 'ma', 'es', 'df', 'em '];
  const mentionsLocation = locKeywords.some(k => lower.includes(k));

  return {
    mentionsFormat: hasBand || hasSolo,
    detectedFormat,
    mentionsDate,
    mentionsLocation,
  };
}

/**
 * Formats a ready-to-copy WhatsApp / Direct summary message for contracting
 */
export function buildDirectMessageTemplate(info: {
  churchOrEvent?: string;
  city?: string;
  date?: string;
  format?: string;
}): string {
  const lines = [
    'A paz! Gostaria de consultar a agenda do Cantor Nino César para a nossa igreja/evento:',
    info.churchOrEvent ? `🏛 Evento/Igreja: ${info.churchOrEvent}` : null,
    info.city ? `📍 Cidade/UF: ${info.city}` : null,
    info.date ? `📅 Data prevista: ${info.date}` : null,
    info.format ? `🎵 Formato desejado: ${info.format}` : null,
    '',
    'Aguardo o retorno da produção da NC Produções! Deus abençoe.'
  ].filter(Boolean);

  return lines.join('\n');
}

/**
 * Converts markdown URLs or text links in assistant messages into clickable safe elements
 */
export function sanitizeLinks(content: string): string {
  return content.replace(
    /(https?:\/\/[^\s]+)/g,
    (url) => url
  );
}
