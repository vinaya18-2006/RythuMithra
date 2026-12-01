import React from 'react';
import { MessageSquare, Mic, RotateCcw, Square, Volume2 } from 'lucide-react';
import type { ChatTurn, LanguageCode, QuickReplyOption } from '../types/advisor';
import { UI_COPY } from '../utils/i18n';

interface ConversationFeedProps {
  turns: ChatTurn[];
  language: LanguageCode;
  activeSpeakingTurnId: string | null;
  isProcessing: boolean;
  onSpeakTurn: (turn: ChatTurn) => void;
  onStopSpeaking: () => void;
  onQuickReply: (option: QuickReplyOption) => void;
  onStartNewQuestion: () => void;
}

export const ConversationFeed: React.FC<ConversationFeedProps> = ({
  turns,
  language,
  activeSpeakingTurnId,
  isProcessing,
  onSpeakTurn,
  onStopSpeaking,
  onQuickReply,
  onStartNewQuestion,
}) => {
  const t = UI_COPY[language];

  return (
    <section id="conversation" className="scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#162419] tracking-tight">
          {t.conversationTitle}
        </h2>
        {turns.length > 0 && (
          <button
            type="button"
            onClick={onStartNewQuestion}
            className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#DCE2D7] bg-white hover:bg-[#F3F5EF] text-sm font-medium text-[#2A3C2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {t.newQuestionBtn}
          </button>
        )}
      </div>

      {turns.length === 0 ? (
        <div className="bg-white border border-[#E4E8DF] rounded-2xl p-8 sm:p-10 text-center">
          <div className="w-12 h-12 rounded-2xl bg-[#EEF5EF] text-[#1D6B3E] flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-6 h-6" />
          </div>
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[#162419]">
            {t.conversationEmptyTitle}
          </h3>
          <p className="mt-2 text-sm sm:text-[15px] text-[#4B584B] max-w-xl mx-auto leading-relaxed">
            {t.conversationEmptyDesc}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {turns.map((turn, idx) => {
            const isFarmer = turn.role === 'farmer';
            const isThisTurnSpeaking = activeSpeakingTurnId === turn.id;
            const isLatestTurn = idx === turns.length - 1;

            const inputLabel =
              turn.inputMethod === 'voice'
                ? t.voiceInputTag
                : turn.inputMethod === 'example'
                  ? t.exampleInputTag
                  : t.textInputTag;

            return (
              <div
                key={turn.id}
                className={`rounded-2xl p-5 sm:p-6 border ${
                  isFarmer
                    ? 'bg-[#F4F8F3] border-[#D7E4D8] ml-0 sm:ml-10'
                    : 'bg-white border-[#E4E8DF] mr-0 sm:mr-10'
                }`}
              >
                {/* Clean Unboxed Metadata Header (Zero-Pill Rule) */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#566558]">
                    <span className="font-semibold text-[#162419]">
                      {isFarmer ? t.farmerLabel : t.assistantLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{turn.timestamp}</span>
                    {isFarmer && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          {turn.inputMethod === 'voice' && <Mic className="w-3.5 h-3.5 text-[#1D6B3E]" />}
                          {inputLabel}
                        </span>
                      </>
                    )}
                    {!isFarmer && turn.detectedCropLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#15522F] font-medium">
                          {t.contextCrop}: {turn.detectedCropLabel}
                        </span>
                      </>
                    )}
                    {!isFarmer && turn.detectedSymptomLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#15522F] font-medium">
                          {t.contextSymptom}: {turn.detectedSymptomLabel}
                        </span>
                      </>
                    )}
                  </div>

                  {!isFarmer && turn.spokenText && (
                    <button
                      type="button"
                      onClick={() => (isThisTurnSpeaking ? onStopSpeaking() : onSpeakTurn(turn))}
                      className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isThisTurnSpeaking
                          ? 'bg-[#FEF3E6] border-[#F3D2B1] text-[#9A3412]'
                          : 'bg-[#FAF9F5] border-[#DCE2D7] text-[#1D6B3E] hover:bg-[#EDF5EF]'
                      }`}
                    >
                      {isThisTurnSpeaking ? (
                        <>
                          <Square className="w-3.5 h-3.5 fill-current" />
                          {t.stopAudioBtn}
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-4 h-4" />
                          {t.listenAgainBtn}
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Main Message Text */}
                <p className="text-[15px] sm:text-base text-[#162419] leading-relaxed">
                  {turn.text}
                </p>

                {/* Optional pronunciation / English clarity helper for regional speech */}
                {turn.transliterationHelper && (
                  <p className="mt-2 text-xs sm:text-sm text-[#566558] leading-relaxed">
                    {turn.transliterationHelper}
                  </p>
                )}

                {/* Interactive Follow-Up Quick Replies on latest assistant follow-up turn */}
                {!isFarmer && isLatestTurn && turn.quickReplies && turn.quickReplies.length > 0 && (
                  <div className="mt-4 pt-3.5 border-t border-[#ECEFE7] flex flex-wrap gap-2">
                    {turn.quickReplies.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={isProcessing}
                        onClick={() => onQuickReply(opt)}
                        className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EDF5EF] hover:bg-[#1D6B3E] text-[#15522F] hover:text-white border border-[#C9DEC9] text-sm font-medium transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
