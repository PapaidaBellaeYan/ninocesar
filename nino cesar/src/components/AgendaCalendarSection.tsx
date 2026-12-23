import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  Instagram,
  MapPin,
  MessageCircle,
  Sparkles,
  User,
  X,
  ArrowUpRight,
  Lock,
} from 'lucide-react';
import {
  WEEKDAY_LABELS_PT,
  EventFormatOption,
  EventPeriodOption,
  PreReservationData,
  buildReservationInquiryText,
  buildWhatsAppShareUrl,
  formatDateLongPT,
  formatDateShortPT,
  formatMonthTitlePT,
  getDemoReservedDates,
  getMonthGrid,
  shiftMonth,
  validatePreReservation,
} from '../utils/calendarHelper';
import { trackGtagEvent } from '../utils/analytics';

interface AgendaCalendarSectionProps {
  onSendToAssistant: (message: string) => void;
}

export const AgendaCalendarSection: React.FC<AgendaCalendarSectionProps> = ({
  onSendToAssistant,
}) => {
  const today = useMemo(() => new Date(), []);
  const reservedKeys = useMemo(() => getDemoReservedDates(today), [today]);

  const [view, setView] = useState<{ year: number; monthIndex: number }>({
    year: today.getFullYear(),
    monthIndex: today.getMonth(),
  });

  const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
  const [formState, setFormState] = useState<{
    nameOrEvent: string;
    cityState: string;
    format: EventFormatOption;
    period: EventPeriodOption;
    whatsapp: string;
  }>({
    nameOrEvent: '',
    cityState: '',
    format: 'Banda Completa',
    period: 'Noite',
    whatsapp: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedReservation, setSubmittedReservation] =
    useState<PreReservationData | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const cells = useMemo(
    () => getMonthGrid(view.year, view.monthIndex, today, reservedKeys),
    [view.year, view.monthIndex, today, reservedKeys]
  );

  const reservedCountInMonth = useMemo(
    () => cells.filter((cell) => cell && cell.status === 'reserved').length,
    [cells]
  );

  const availableCountInMonth = useMemo(
    () => cells.filter((cell) => cell && cell.status === 'available').length,
    [cells]
  );

  const isViewingCurrentOrPastMonth =
    view.year < today.getFullYear() ||
    (view.year === today.getFullYear() && view.monthIndex <= today.getMonth());

  useEffect(() => {
    if (!selectedDateKey) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDateKey]);

  const openDateModal = (dateKey: string) => {
    setSelectedDateKey(dateKey);
    setSubmittedReservation(null);
    setErrors({});
    setCopiedSummary(false);
  };

  const closeModal = () => {
    setSelectedDateKey(null);
    setSubmittedReservation(null);
    setErrors({});
    setCopiedSummary(false);
  };

  const handlePrevMonth = () => {
    if (isViewingCurrentOrPastMonth) return;
    setView((prev) => shiftMonth(prev.year, prev.monthIndex, -1));
  };

  const handleNextMonth = () => {
    setView((prev) => shiftMonth(prev.year, prev.monthIndex, 1));
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedDateKey) return;

    const candidate: PreReservationData = {
      dateKey: selectedDateKey,
      ...formState,
    };

    const validationErrors = validatePreReservation(candidate);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    trackGtagEvent('click_consultar_agenda');
    setSubmittedReservation(candidate);
  };

  const handleSendToNinoAI = () => {
    if (!submittedReservation) return;
    const inquiry = buildReservationInquiryText(submittedReservation);
    closeModal();
    onSendToAssistant(inquiry);
  };

  const handleCopySummary = () => {
    if (!submittedReservation) return;
    navigator.clipboard.writeText(buildReservationInquiryText(submittedReservation));
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <section
      id="agenda-calendario"
      className="py-20 sm:py-24 relative bg-[#0a0a0a] border-b border-amber-500/15 overflow-x-clip"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] max-w-full h-[400px] bg-amber-500/5 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold mb-4">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>Agenda Oficial • NC Produções</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white font-serif-gold mb-3">
            Calendário de Agenda
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Consulte a disponibilidade mensal e selecione uma data disponível para registrar sua pré-reserva junto à assessoria executiva.
          </p>
        </div>

        {/* Calendar Card */}
        <div className="rounded-3xl border border-amber-500/30 bg-[#121217] shadow-2xl overflow-hidden">
          {/* Calendar Header */}
          <div className="px-4 sm:px-8 py-5 bg-gradient-to-r from-[#17171e] via-[#1c1a15] to-[#17171e] border-b border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between sm:justify-start gap-4">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={isViewingCurrentOrPastMonth}
                aria-label="Mês anterior"
                className="w-10 h-10 rounded-xl border border-amber-500/30 bg-zinc-900/90 text-amber-300 hover:bg-amber-500/15 hover:border-amber-400 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="text-center sm:text-left min-w-0 flex-1 sm:min-w-[180px] sm:flex-initial">
                <h3 className="text-lg sm:text-2xl font-bold text-white font-serif-gold tracking-wide">
                  {formatMonthTitlePT(view.year, view.monthIndex)}
                </h3>
                <p className="text-[11px] sm:text-xs text-zinc-400">
                  {availableCountInMonth} datas disponíveis • {reservedCountInMonth} reservadas
                </p>
              </div>

              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Próximo mês"
                className="w-10 h-10 rounded-xl border border-amber-500/30 bg-zinc-900/90 text-amber-300 hover:bg-amber-500/15 hover:border-amber-400 transition-all flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2 text-[11px] sm:text-xs text-zinc-300">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90 shadow-sm shadow-amber-400/40" />
                Disponível
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                Reservado
              </span>
              <span className="flex items-center gap-1.5 text-zinc-500">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                Indisponível
              </span>
            </div>
          </div>

          {/* Grid Body */}
          <div className="p-2 sm:p-6">
            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-1 sm:gap-2.5 mb-2">
              {WEEKDAY_LABELS_PT.map((label) => (
                <div
                  key={label}
                  className="min-w-0 text-center text-[10px] sm:text-xs font-bold uppercase tracking-wider text-amber-300/80 py-2"
                >
                  {label}
                </div>
              ))}
            </div>

            {/* Days grid */}
            <div
              className="grid grid-cols-7 gap-1 sm:gap-2.5"
              data-testid="calendar-days-grid"
            >
              {cells.map((cell, idx) => {
                if (!cell) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="min-w-0 min-h-[54px] sm:min-h-[78px] rounded-lg sm:rounded-xl bg-zinc-950/30 border border-zinc-900/50"
                      aria-hidden="true"
                    />
                  );
                }

                if (cell.status === 'past') {
                  return (
                    <button
                      key={cell.dateKey}
                      type="button"
                      disabled
                      aria-label={`${formatDateShortPT(cell.dateKey)} - Data passada`}
                      className="min-w-0 overflow-hidden min-h-[54px] sm:min-h-[78px] rounded-lg sm:rounded-xl p-1 sm:p-2.5 flex flex-col items-start justify-between bg-zinc-950/40 border border-zinc-900 text-zinc-600 opacity-45 cursor-not-allowed select-none"
                    >
                      <span className="text-xs sm:text-sm font-semibold">{cell.day}</span>
                      <span className="hidden sm:inline text-[10px] text-zinc-600 font-medium">
                        Encerrada
                      </span>
                    </button>
                  );
                }

                if (cell.status === 'reserved') {
                  return (
                    <button
                      key={cell.dateKey}
                      type="button"
                      disabled
                      aria-label={`${formatDateShortPT(cell.dateKey)} - Reservado`}
                      className="min-w-0 overflow-hidden min-h-[54px] sm:min-h-[78px] rounded-lg sm:rounded-xl p-0.5 sm:p-2.5 flex flex-col items-start justify-between bg-red-950/30 border border-red-900/50 text-red-200/80 cursor-not-allowed select-none relative"
                    >
                      <div className="w-full px-0.5 sm:px-0 flex items-center justify-between">
                        <span className="text-xs sm:text-sm font-bold text-red-300/90">
                          {cell.day}
                        </span>
                        <Lock className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-red-400/70 shrink-0" />
                      </div>
                      <span className="w-full text-center text-[7px] sm:text-[10px] font-semibold sm:font-bold normal-case sm:uppercase tracking-tighter sm:tracking-wider px-0 sm:px-1 py-0.5 rounded bg-red-900/40 text-red-300/90 sm:border sm:border-red-800/40 leading-none">
                        Reservado
                      </span>
                    </button>
                  );
                }

                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    onClick={() => openDateModal(cell.dateKey)}
                    aria-label={`${formatDateShortPT(cell.dateKey)} - Disponível para pré-reserva`}
                    className={`min-w-0 overflow-hidden min-h-[54px] sm:min-h-[78px] rounded-lg sm:rounded-xl p-1 sm:p-2.5 flex flex-col items-start justify-between transition-all cursor-pointer group ${
                      cell.isToday
                        ? 'bg-amber-500/15 border border-amber-400 text-white shadow-md shadow-amber-500/10 hover:bg-amber-500/25'
                        : 'bg-[#181820] border border-zinc-800 hover:border-amber-400/70 hover:bg-amber-500/10 text-zinc-100'
                    }`}
                  >
                    <div className="w-full flex items-center justify-between">
                      <span
                        className={`text-xs sm:text-sm font-bold ${
                          cell.isToday
                            ? 'text-amber-300'
                            : 'text-zinc-100 group-hover:text-amber-300'
                        }`}
                      >
                        {cell.day}
                      </span>
                      {cell.isToday ? (
                        <span className="hidden sm:inline text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-amber-400/20 text-amber-300">
                          Hoje
                        </span>
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/70 group-hover:bg-amber-300 shrink-0" />
                      )}
                    </div>
                    <span className="text-[8px] sm:text-[10px] font-semibold text-amber-300/80 group-hover:text-amber-200 leading-tight">
                      <span className="sm:hidden">Livre</span>
                      <span className="hidden sm:inline">Disponível</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-5 text-[11px] sm:text-xs text-zinc-400 text-center">
              * As datas marcadas como <span className="text-red-300/90 font-medium">Reservado</span> ilustram a ocupação prévia da agenda. A confirmação definitiva ocorre após validação formal da NC Produções.
            </p>
          </div>
        </div>
      </div>

      {/* Pre-Reservation Modal */}
      {selectedDateKey && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-agenda-title"
            className="w-full max-w-lg rounded-2xl border border-amber-500/40 bg-[#121217] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#17171f] via-[#1f1c14] to-[#17171f] border-b border-amber-500/25 flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-widest font-semibold text-amber-400 flex items-center gap-1.5 mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {submittedReservation
                    ? 'Solicitação Registrada'
                    : 'Pré-Reserva / Consulta de Data'}
                </p>
                <h3
                  id="modal-agenda-title"
                  className="text-lg sm:text-xl font-bold text-white font-serif-gold"
                >
                  {formatDateLongPT(selectedDateKey)}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Fechar janela de pré-reserva"
                className="p-2 rounded-lg text-zinc-400 hover:text-amber-300 hover:bg-zinc-800/80 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {!submittedReservation ? (
              <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  Preencha as informações abaixo para que nossa assessoria executiva verifique a viabilidade logística para esta data.
                </p>

                {/* Nome / Igreja ou Evento */}
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-semibold text-zinc-200 mb-1.5"
                  >
                    Nome completo / Igreja ou Evento
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-amber-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="res-name"
                      type="text"
                      value={formState.nameOrEvent}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          nameOrEvent: e.target.value,
                        }))
                      }
                      placeholder="Ex.: Pr. João Silva / Igreja Central"
                      className="w-full bg-zinc-900 border border-zinc-700/80 focus:border-amber-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
                    />
                  </div>
                  {errors.nameOrEvent && (
                    <p className="mt-1 text-xs text-red-400">{errors.nameOrEvent}</p>
                  )}
                </div>

                {/* Cidade/UF */}
                <div>
                  <label
                    htmlFor="res-city"
                    className="block text-xs font-semibold text-zinc-200 mb-1.5"
                  >
                    Cidade/UF
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-amber-400/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="res-city"
                      type="text"
                      value={formState.cityState}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          cityState: e.target.value,
                        }))
                      }
                      placeholder="Ex.: Belo Horizonte/MG"
                      className="w-full bg-zinc-900 border border-zinc-700/80 focus:border-amber-400 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
                    />
                  </div>
                  {errors.cityState && (
                    <p className="mt-1 text-xs text-red-400">{errors.cityState}</p>
                  )}
                </div>

                {/* Formato desejado & Período */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="res-format"
                      className="block text-xs font-semibold text-zinc-200 mb-1.5"
                    >
                      Formato desejado
                    </label>
                    <select
                      id="res-format"
                      value={formState.format}
                      onChange={(e) =>
                        setFormState((prev) => ({
                          ...prev,
                          format: e.target.value as EventFormatOption,
                        }))
                      }
                      className="w-full bg-zinc-900 border border-zinc-700/80 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-400"
                    >
                      <option value="Banda Completa">Banda Completa</option>
                      <option value="Solo">Solo</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="res-period"
                      className="block text-xs font-semibold text-zinc-200 mb-1.5"
                    >
                      Período
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-amber-400/80 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        id="res-period"
                        value={formState.period}
                        onChange={(e) =>
                          setFormState((prev) => ({
                            ...prev,
                            period: e.target.value as EventPeriodOption,
                          }))
                        }
                        className="w-full bg-zinc-900 border border-zinc-700/80 focus:border-amber-400 rounded-xl pl-9 pr-3.5 py-2.5 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-400"
                      >
                        <option value="Manhã">Manhã</option>
                        <option value="Tarde">Tarde</option>
                        <option value="Noite">Noite</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* WhatsApp */}
                <div>
                  <label
                    htmlFor="res-whatsapp"
                    className="block text-xs font-semibold text-zinc-200 mb-1.5"
                  >
                    WhatsApp
                  </label>
                  <input
                    id="res-whatsapp"
                    type="tel"
                    value={formState.whatsapp}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        whatsapp: e.target.value,
                      }))
                    }
                    placeholder="Ex.: (11) 99999-8888"
                    className="w-full bg-zinc-900 border border-zinc-700/80 focus:border-amber-400 rounded-xl px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
                  />
                  {errors.whatsapp && (
                    <p className="mt-1 text-xs text-red-400">{errors.whatsapp}</p>
                  )}
                </div>

                {/* Form Actions */}
                <div className="pt-2 flex flex-col-reverse sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="sm:w-1/3 py-3 px-4 rounded-xl text-xs font-semibold text-zinc-300 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 transition-colors cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="sm:w-2/3 py-3 px-5 rounded-xl gold-button-gradient text-black font-extrabold text-sm shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-black" />
                    <span>Registrar Pré-Reserva</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 space-y-5">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30">
                  <CheckCircle2 className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <h4 className="text-sm sm:text-base font-bold text-white">
                      Interesse registrado com sucesso.
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      Agradecemos o seu contato. O interesse na data{' '}
                      <strong className="text-amber-300">
                        {formatDateShortPT(submittedReservation.dateKey)}
                      </strong>{' '}
                      ({submittedReservation.period}) para{' '}
                      <strong className="text-white">
                        {submittedReservation.nameOrEvent}
                      </strong>{' '}
                      foi preparado. Para darmos continuidade à consulta formal e ao alinhamento logístico, encaminhe os dados abaixo para nossa assessoria.
                    </p>
                  </div>
                </div>

                {/* Summary block */}
                <div className="rounded-xl bg-zinc-950/70 border border-zinc-800 p-4 text-xs text-zinc-300 space-y-1.5">
                  <div className="flex items-center justify-between border-b border-zinc-800 pb-2 mb-2">
                    <span className="font-semibold text-amber-300 uppercase tracking-wider text-[11px]">
                      Resumo da Consulta
                    </span>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
                    >
                      {copiedSummary ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar resumo</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p>
                    <span className="text-zinc-500">Data:</span>{' '}
                    {formatDateShortPT(submittedReservation.dateKey)} •{' '}
                    {submittedReservation.period}
                  </p>
                  <p>
                    <span className="text-zinc-500">Solicitante / Evento:</span>{' '}
                    {submittedReservation.nameOrEvent}
                  </p>
                  <p>
                    <span className="text-zinc-500">Localidade:</span>{' '}
                    {submittedReservation.cityState}
                  </p>
                  <p>
                    <span className="text-zinc-500">Formato:</span>{' '}
                    {submittedReservation.format}
                  </p>
                  <p>
                    <span className="text-zinc-500">WhatsApp:</span>{' '}
                    {submittedReservation.whatsapp}
                  </p>
                </div>

                {/* Forwarding actions */}
                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={handleSendToNinoAI}
                    className="w-full py-3.5 px-5 rounded-xl gold-button-gradient text-black font-extrabold text-sm shadow-lg shadow-amber-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-black" />
                    <span>Encaminhar para o Assessor Digital (Nino AI)</span>
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href="https://www.instagram.com/cantorninocesar"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackGtagEvent('click_instagram_direct')}
                      className="py-3 px-4 rounded-xl text-xs font-bold text-amber-200 bg-zinc-900 hover:bg-zinc-800 border border-amber-500/35 hover:border-amber-400 transition-all flex items-center justify-center gap-1.5"
                    >
                      <Instagram className="w-4 h-4 text-amber-400" />
                      <span>Direct NC Produções</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={buildWhatsAppShareUrl(submittedReservation)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-3 px-4 rounded-xl text-xs font-bold text-emerald-200 bg-emerald-950/50 hover:bg-emerald-900/50 border border-emerald-500/35 hover:border-emerald-400 transition-all flex items-center justify-center gap-1.5"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>Enviar via WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
