import React from 'react';
import {
  AlertCircle,
  Loader2,
  Mic,
  MicOff,
  Send,
  Square,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { LanguageCode } from '../types/advisor';
import { LANGUAGE_OPTIONS, UI_COPY } from '../utils/i18n';
import type { VoiceErrorInfo } from '../utils/speechEngine';

interface VoiceConsoleProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  voiceSupported: boolean;
  isRequestingMic: boolean;
  isListening: boolean;
  isProcessing: boolean;
  isSpeaking: boolean;
  autoSpeak: boolean;
  onToggleAutoSpeak: () => void;
  onStopSpeaking: () => void;
  interimTranscript: string;
  voiceError: VoiceErrorInfo | null;
  ttsNotice: string | null;
  onMicButtonClick: () => void;
  textInput: string;
  onTextInputChange: (val: string) => void;
  onTextSubmit: (e: React.FormEvent) => void;
}

export const VoiceConsole: React.FC<VoiceConsoleProps> = ({
  language,
  onLanguageChange,
  voiceSupported,
  isRequestingMic,
  isListening,
  isProcessing,
  isSpeaking,
  autoSpeak,
  onToggleAutoSpeak,
  onStopSpeaking,
  interimTranscript,
  voiceError,
  ttsNotice,
  onMicButtonClick,
  textInput,
  onTextInputChange,
  onTextSubmit,
}) => {
  const t = UI_COPY[language];

  const micStatusLabel = isRequestingMic
    ? t.micRequesting
    : isListening
      ? t.micListening
      : isProcessing
        ? t.micProcessing
        : t.micTapToSpeak;

  return (
    <div className="flex flex-col justify-between h-full bg-white border border-[#E4E8DF] rounded-2xl p-6 sm:p-8">
      {/* Header & Language Selector */}
      <div>
        <p className="text-xs sm:text-sm font-medium text-[#3F5A45] tracking-normal mb-2">
          {t.heroKicker}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#162419] leading-[1.15] text-balance">
          {t.heroTitle}
        </h1>
        <p className="mt-3 text-[15px] sm:text-base text-[#4B584B] leading-relaxed max-w-2xl">
          {t.heroSubtitle}
        </p>

        {/* Language Selector */}
        <div className="mt-6">
          <span className="block text-xs font-medium text-[#566558] mb-2">
            {t.languageSectionLabel}
          </span>
          <div
            role="tablist"
            aria-label={t.languageSectionLabel}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F3F5EF] border border-[#E4E8DF] rounded-xl"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onLanguageChange(opt.code)}
                  className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6B3E] ${
                    active
                      ? 'bg-[#1D6B3E] text-white shadow-sm'
                      : 'text-[#314435] hover:bg-white/80 hover:text-[#162419]'
                  }`}
                >
                  {opt.nativeLabel}
                  {opt.code !== 'en' && (
                    <span
                      className={`ml-1.5 text-xs font-normal ${
                        active ? 'text-white/85' : 'text-[#5A6B5D]'
                      }`}
                    >
                      {opt.shortLabel}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Speak to Your Farm Assistant Centerpiece */}
      <div className="mt-7 pt-6 border-t border-[#ECEFE7]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="font-display text-lg font-semibold text-[#162419]">
            {t.speakSectionTitle}
          </h2>
          <div className="flex items-center gap-2">
            {isSpeaking && (
              <button
                type="button"
                onClick={onStopSpeaking}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-[#9A3412] bg-[#FEF3E6] border border-[#F3D2B1] hover:bg-[#FDE6CE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Square className="w-3.5 h-3.5 fill-current" />
                {t.stopSpeakingBtn}
              </button>
            )}
            <button
              type="button"
              onClick={onToggleAutoSpeak}
              aria-pressed={autoSpeak}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6B3E] ${
                autoSpeak
                  ? 'bg-[#EDF5EF] border-[#C5DEC9] text-[#15522F]'
                  : 'bg-[#FAF9F5] border-[#E4E8DF] text-[#4B584B] hover:text-[#162419]'
              }`}
            >
              {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              {t.autoSpeakLabel}
            </button>
          </div>
        </div>

        {/* Prominent Microphone Interaction Zone */}
        <div className="flex flex-col sm:flex-row items-center gap-6 py-4 px-5 rounded-2xl bg-[#FAF9F5] border border-[#E6EAE0]">
          <div className="relative flex items-center justify-center shrink-0 my-2">
            {isListening && (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#1D6B3E]/25 animate-voice-ripple pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-[#1D6B3E]/20 animate-voice-ripple-delayed pointer-events-none"
                />
              </>
            )}

            <button
              type="button"
              onClick={onMicButtonClick}
              disabled={isProcessing || isRequestingMic}
              aria-label={isListening ? t.micStop : t.micTapToSpeak}
              className={`relative z-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-transform duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D6B3E] disabled:opacity-70 disabled:cursor-not-allowed ${
                isListening
                  ? 'bg-[#B91C1C] text-white shadow-lg shadow-[#B91C1C]/25'
                  : voiceSupported
                    ? 'bg-[#1D6B3E] hover:bg-[#15522F] text-white shadow-lg shadow-[#1D6B3E]/25'
                    : 'bg-[#5A6B5D] hover:bg-[#49574B] text-white'
              }`}
            >
              {isRequestingMic || isProcessing ? (
                <Loader2 className="w-9 h-9 animate-spin" />
              ) : isListening ? (
                <Square className="w-8 h-8 fill-current" />
              ) : voiceSupported ? (
                <Mic className="w-10 h-10" />
              ) : (
                <MicOff className="w-9 h-9" />
              )}
              <span className="mt-1.5 text-[11px] font-semibold tracking-wide whitespace-nowrap">
                {isListening ? t.micStop : language === 'te' ? 'మాట్లాడండి' : language === 'hi' ? 'बोलें' : 'Speak'}
              </span>
            </button>
          </div>

          <div className="flex-1 text-center sm:text-left min-w-0">
            <div className="flex items-center justify-center sm:justify-start gap-2.5">
              <p className="text-base font-semibold text-[#162419]">{micStatusLabel}</p>
              {isListening && (
                <div className="flex items-center gap-1 h-4" aria-hidden="true">
                  <span className="w-1 h-3.5 rounded-full bg-[#1D6B3E] animate-voice-bar" />
                  <span
                    className="w-1 h-4 rounded-full bg-[#1D6B3E] animate-voice-bar"
                    style={{ animationDelay: '0.15s' }}
                  />
                  <span
                    className="w-1 h-3 rounded-full bg-[#1D6B3E] animate-voice-bar"
                    style={{ animationDelay: '0.3s' }}
                  />
                </div>
              )}
            </div>

            {interimTranscript ? (
              <div className="mt-2.5 p-3 rounded-xl bg-white border border-[#D8E2D6]">
                <span className="block text-xs text-[#566558] mb-0.5">{t.liveHeardLabel}</span>
                <p className="text-[15px] font-medium text-[#162419] break-words">
                  “{interimTranscript}”
                </p>
              </div>
            ) : (
              <p className="mt-1.5 text-sm text-[#4B584B] leading-relaxed">
                {language === 'te'
                  ? 'ఉదాహరణకు చెప్పండి: "నా టమాటా చెట్ల ఆకులు పసుపు రంగులోకి మారుతున్నాయి"'
                  : language === 'hi'
                    ? 'उदाहरण के लिए बोलें: "मेरे टमाटर के पौधे की पत्तियां पीली पड़ रही हैं"'
                    : 'Try saying: "My tomato plant leaves are turning yellow"'}
              </p>
            )}
          </div>
        </div>

        {/* Real Voice Error Banner (Never fakes success) */}
        {voiceError && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-3 p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B]"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="text-sm leading-relaxed">
              <span className="font-semibold">
                {voiceError.code === 'permission-denied'
                  ? language === 'te'
                    ? 'మైక్రోఫోన్ అనుమతి అవసరం · '
                    : language === 'hi'
                      ? 'माइक्रोफ़ोन अनुमति आवश्यक · '
                      : 'Microphone permission needed · '
                  : voiceError.code === 'unsupported'
                    ? language === 'te'
                      ? 'బ్రౌజర్ సపోర్ట్ లేదు · '
                      : language === 'hi'
                        ? 'ब्राउज़र समर्थित नहीं · '
                        : 'Browser voice unavailable · '
                    : ''}
              </span>
              {voiceError.message}
            </div>
          </div>
        )}

        {/* Honest TTS fallback notice if browser lacks native Telugu/Hindi voice */}
        {ttsNotice && !voiceError && (
          <div className="mt-3 flex items-start gap-2.5 p-3 rounded-xl bg-[#FEF8EC] border border-[#F2DFB6] text-[#7C4A03] text-xs leading-relaxed">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{ttsNotice}</span>
          </div>
        )}

        {/* Text Input Alternative */}
        <form onSubmit={onTextSubmit} className="mt-5">
          <label
            htmlFor="farmer-text-query"
            className="block text-xs font-medium text-[#566558] mb-2"
          >
            {t.textAlternativeLabel}
          </label>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              id="farmer-text-query"
              type="text"
              value={textInput}
              onChange={(e) => onTextInputChange(e.target.value)}
              placeholder={t.textPlaceholder}
              disabled={isProcessing}
              className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#FAF9F5] border border-[#DCE2D7] text-[15px] text-[#162419] placeholder:text-[#758476] focus:outline-none focus:border-[#1D6B3E] focus:bg-white focus:ring-2 focus:ring-[#1D6B3E]/15 transition-colors"
            />
            <button
              type="submit"
              disabled={isProcessing || !textInput.trim()}
              className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#162419] hover:bg-[#1D6B3E] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6B3E]"
            >
              {isProcessing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {t.sendBtn}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
