export type DayStatus = 'past' | 'reserved' | 'available';
export type EventFormatOption = 'Banda Completa' | 'Solo';
export type EventPeriodOption = 'Manhã' | 'Tarde' | 'Noite';

export interface CalendarDayCell {
  day: number;
  dateKey: string;
  status: DayStatus;
  isToday: boolean;
}

export interface PreReservationData {
  dateKey: string;
  nameOrEvent: string;
  cityState: string;
  format: EventFormatOption;
  period: EventPeriodOption;
  whatsapp: string;
}

export const MONTH_NAMES_PT: readonly string[] = [
  'Janeiro',
  'Fevereiro',
  'Março',
  'Abril',
  'Maio',
  'Junho',
  'Julho',
  'Agosto',
  'Setembro',
  'Outubro',
  'Novembro',
  'Dezembro',
];

export const WEEKDAY_LABELS_PT: readonly string[] = [
  'Dom',
  'Seg',
  'Ter',
  'Qua',
  'Qui',
  'Sex',
  'Sáb',
];

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export function toDateKey(year: number, monthIndex: number, day: number): string {
  return `${year}-${pad2(monthIndex + 1)}-${pad2(day)}`;
}

export function getTodayKey(today: Date): string {
  return toDateKey(today.getFullYear(), today.getMonth(), today.getDate());
}

export function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function shiftMonth(
  year: number,
  monthIndex: number,
  delta: number
): { year: number; monthIndex: number } {
  const date = new Date(year, monthIndex + delta, 1);
  return { year: date.getFullYear(), monthIndex: date.getMonth() };
}

export function formatMonthTitlePT(year: number, monthIndex: number): string {
  return `${MONTH_NAMES_PT[monthIndex]} de ${year}`;
}

export function formatDateLongPT(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d || m < 1 || m > 12) return dateKey;
  return `${d} de ${MONTH_NAMES_PT[m - 1].toLowerCase()} de ${y}`;
}

export function formatDateShortPT(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  return `${pad2(d)}/${pad2(m)}/${y}`;
}

/**
 * Generates fictional demo reserved dates for visual demonstration:
 * - 3 to 4 dates in the current month (prioritizing upcoming days after today)
 * - 3 dates in the following month so forward navigation feels realistic
 */
export function getDemoReservedDates(today: Date): Set<string> {
  const reserved = new Set<string>();
  const year = today.getFullYear();
  const monthIndex = today.getMonth();
  const todayDay = today.getDate();
  const totalDays = getDaysInMonth(year, monthIndex);

  const futureDays: number[] = [];
  for (let d = todayDay + 2; d <= totalDays; d += 1) {
    futureDays.push(d);
  }

  const pickedCurrent: number[] = [];
  if (futureDays.length >= 4) {
    const indices = [
      0,
      Math.floor(futureDays.length * 0.35),
      Math.floor(futureDays.length * 0.68),
      futureDays.length - 1,
    ];
    for (const idx of indices) {
      pickedCurrent.push(futureDays[idx]);
    }
  } else {
    // Near end of month: fill from remaining upcoming days, then earliest days of month
    for (const d of futureDays) {
      pickedCurrent.push(d);
    }
    const fallbackCandidates = [
      todayDay + 1,
      Math.max(1, todayDay - 2),
      Math.max(1, todayDay - 5),
      Math.max(1, todayDay - 9),
    ];
    for (const cand of fallbackCandidates) {
      if (pickedCurrent.length >= 4) break;
      if (cand >= 1 && cand <= totalDays && cand !== todayDay && !pickedCurrent.includes(cand)) {
        pickedCurrent.push(cand);
      }
    }
  }

  for (const day of pickedCurrent) {
    reserved.add(toDateKey(year, monthIndex, day));
  }

  const next = shiftMonth(year, monthIndex, 1);
  for (const nextDay of [9, 16, 23]) {
    if (nextDay <= getDaysInMonth(next.year, next.monthIndex)) {
      reserved.add(toDateKey(next.year, next.monthIndex, nextDay));
    }
  }

  return reserved;
}

export function getMonthGrid(
  year: number,
  monthIndex: number,
  today: Date,
  reservedKeys: Set<string>
): Array<CalendarDayCell | null> {
  const firstWeekday = new Date(year, monthIndex, 1).getDay();
  const totalDays = getDaysInMonth(year, monthIndex);
  const todayKey = getTodayKey(today);

  const cells: Array<CalendarDayCell | null> = [];
  for (let i = 0; i < firstWeekday; i += 1) {
    cells.push(null);
  }

  for (let day = 1; day <= totalDays; day += 1) {
    const dateKey = toDateKey(year, monthIndex, day);
    const isToday = dateKey === todayKey;
    let status: DayStatus;

    if (dateKey < todayKey) {
      status = 'past';
    } else if (reservedKeys.has(dateKey)) {
      status = 'reserved';
    } else {
      status = 'available';
    }

    cells.push({
      day,
      dateKey,
      status,
      isToday,
    });
  }

  return cells;
}

export function validatePreReservation(
  data: Partial<PreReservationData>
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.nameOrEvent || data.nameOrEvent.trim().length < 2) {
    errors.nameOrEvent = 'Por gentileza, informe o nome completo, igreja ou evento.';
  }

  if (!data.cityState || data.cityState.trim().length < 2) {
    errors.cityState = 'Por gentileza, informe a cidade e o estado (UF).';
  }

  const digits = (data.whatsapp || '').replace(/\D/g, '');
  if (digits.length < 10) {
    errors.whatsapp = 'Por gentileza, informe um número de WhatsApp válido com DDD.';
  }

  if (!data.format) {
    errors.format = 'Selecione o formato de apresentação desejado.';
  }

  if (!data.period) {
    errors.period = 'Selecione o período previsto para o evento.';
  }

  return errors;
}

export function buildReservationInquiryText(data: PreReservationData): string {
  const formattedDate = `${formatDateShortPT(data.dateKey)} (${formatDateLongPT(data.dateKey)})`;
  return [
    'Olá. Gostaria de registrar uma consulta de pré-reserva para a agenda de Nino César (NC Produções):',
    `Data pretendida: ${formattedDate}`,
    `Período: ${data.period}`,
    `Nome / Igreja ou Evento: ${data.nameOrEvent.trim()}`,
    `Cidade/UF: ${data.cityState.trim()}`,
    `Formato desejado: ${data.format}`,
    `WhatsApp para retorno: ${data.whatsapp.trim()}`,
    'Aguardo a confirmação de disponibilidade e orientações da produção.',
  ].join('\n');
}

export function buildWhatsAppShareUrl(data: PreReservationData): string {
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(
    buildReservationInquiryText(data)
  )}`;
}
