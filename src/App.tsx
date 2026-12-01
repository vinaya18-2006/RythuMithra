import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';
import type {
  AdvisorApiResponse,
  AdvisorSessionState,
  ChatTurn,
  CropCatalogItem,
  GuidanceReport,
  LanguageCode,
  QuickReplyOption,
} from './types/advisor';
import {
  BrowserVoiceRecognizer,
  getVoiceErrorMessage,
  isSpeechRecognitionSupported,
  requestMicrophonePermission,
  speakText,
  stopSpeaking,
  type VoiceErrorInfo,
} from './utils/speechEngine';
import { type ExampleQuestionItem, UI_COPY } from './utils/i18n';
import { VoiceConsole } from './components/VoiceConsole';
import { FieldContextPanel } from './components/FieldContextPanel';
import { ConversationFeed } from './components/ConversationFeed';
import { GuidanceCards } from './components/GuidanceCards';
import { ExampleQuestions } from './components/ExampleQuestions';
import { CropGuideGrid } from './components/CropGuideGrid';

const INITIAL_SESSION: AdvisorSessionState = {
  cropId: null,
  symptomId: null,
  durationText: null,
  stage: 'initial',
};

function formatTimeNow(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>('te');
  const [session, setSession] = useState<AdvisorSessionState>(INITIAL_SESSION);
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [latestGuidance, setLatestGuidance] = useState<GuidanceReport | null>(null);
  const [detectedCropLabel, setDetectedCropLabel] = useState<string | null>(null);
  const [detectedSymptomLabel, setDetectedSymptomLabel] = useState<string | null>(null);
  const [detectedDuration, setDetectedDuration] = useState<string | null>(null);

  const [crops, setCrops] = useState<CropCatalogItem[]>([]);
  const [textInput, setTextInput] = useState('');

  // Real voice recognition & synthesis states
  const [voiceSupported] = useState<boolean>(() => isSpeechRecognitionSupported());
  const [isRequestingMic, setIsRequestingMic] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [interimTranscript, setInterimTranscript] = useState('');
  const [voiceError, setVoiceError] = useState<VoiceErrorInfo | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  const [autoSpeak, setAutoSpeak] = useState(true);
  const [activeSpeakingTurnId, setActiveSpeakingTurnId] = useState<string | null>(null);
  const [ttsNotice, setTtsNotice] = useState<string | null>(null);

  const recognizerRef = useRef<BrowserVoiceRecognizer | null>(null);
  const conversationAnchorRef = useRef<HTMLDivElement | null>(null);

  const t = UI_COPY[language];

  // Fetch local crop catalog on mount (works completely without API keys)
  useEffect(() => {
    let active = true;
    fetch('/api/crops')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Failed to load crops'))))
      .then((data: { crops?: CropCatalogItem[] }) => {
        if (active && Array.isArray(data.crops)) {
          setCrops(data.crops);
        }
      })
      .catch(() => {
        // Non-blocking: core voice/text advisor still works even if catalog fetch fails
      });

    // Pre-warm speechSynthesis voices list in browsers that load voices asynchronously
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.getVoices();
    }

    return () => {
      active = false;
      recognizerRef.current?.abort();
      stopSpeaking();
    };
  }, []);

  const handleStopSpeaking = useCallback(() => {
    stopSpeaking();
    setActiveSpeakingTurnId(null);
  }, []);

  const triggerSpeak = useCallback(
    (turnId: string, spokenText: string, lang: LanguageCode) => {
      setTtsNotice(null);
      const started = speakText(spokenText, lang, {
        onStart: () => setActiveSpeakingTurnId(turnId),
        onEnd: () => setActiveSpeakingTurnId((curr) => (curr === turnId ? null : curr)),
        onNoNativeVoice: () => setTtsNotice(UI_COPY[lang].ttsFallbackNotice),
      });
      if (!started) {
        setActiveSpeakingTurnId(null);
      }
    },
    []
  );

  const submitQuery = useCallback(
    async (
      rawText: string,
      inputMethod: 'voice' | 'text' | 'example',
      overrideLanguage?: LanguageCode,
      overrideSession?: AdvisorSessionState
    ) => {
      const cleaned = rawText.trim();
      if (!cleaned) return;

      const activeLang = overrideLanguage ?? language;
      const activeSession = overrideSession ?? session;

      setApiError(null);
      setVoiceError(null);
      setTtsNotice(null);
      handleStopSpeaking();

      const farmerTurn: ChatTurn = {
        id: `farmer-${Date.now()}`,
        role: 'farmer',
        text: cleaned,
        inputMethod,
        timestamp: formatTimeNow(),
        language: activeLang,
      };

      setTurns((prev) => [...prev, farmerTurn]);
      setIsProcessing(true);

      try {
        const res = await fetch('/api/advise', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            transcript: cleaned,
            language: activeLang,
            session: activeSession,
            inputMethod,
          }),
        });

        if (!res.ok) {
          throw new Error(`Advisor request failed (${res.status})`);
        }

        const data: AdvisorApiResponse = await res.json();

        setSession(data.updatedSession);
        setDetectedCropLabel(data.detectedCrop?.label ?? null);
        setDetectedSymptomLabel(data.detectedSymptom?.label ?? null);
        setDetectedDuration(data.detectedDuration ?? null);
        if (data.guidance) {
          setLatestGuidance(data.guidance);
        } else if (data.updatedSession.stage !== 'guidance_ready') {
          setLatestGuidance(null);
        }

        const assistantTurnId = `assistant-${Date.now()}`;
        const assistantTurn: ChatTurn = {
          id: assistantTurnId,
          role: 'assistant',
          text: data.replyText,
          transliterationHelper: data.transliterationHelper,
          spokenText: data.spokenText,
          timestamp: formatTimeNow(),
          language: activeLang,
          detectedCropLabel: data.detectedCrop?.label,
          detectedSymptomLabel: data.detectedSymptom?.label,
          detectedDuration: data.detectedDuration ?? undefined,
          quickReplies: data.quickReplies,
          guidance: data.guidance,
          source: data.source,
        };

        setTurns((prev) => [...prev, assistantTurn]);

        if (autoSpeak && data.spokenText) {
          triggerSpeak(assistantTurnId, data.spokenText, activeLang);
        }
      } catch {
        setApiError(
          activeLang === 'te'
            ? 'సమాధానం పొందడంలో తాత్కాలిక సమస్య ఏర్పడింది. దయచేసి మళ్ళీ ప్రయత్నించండి.'
            : activeLang === 'hi'
              ? 'जवाब लाने में अस्थायी समस्या आई। कृपया फिर से कोशिश करें।'
              : 'Unable to reach the farm advisor service right now. Please try again.'
        );
      } finally {
        setIsProcessing(false);
      }
    },
    [autoSpeak, handleStopSpeaking, language, session, triggerSpeak]
  );

  const handleLanguageChange = (newLang: LanguageCode) => {
    if (isListening) {
      recognizerRef.current?.abort();
      setIsListening(false);
    }
    handleStopSpeaking();
    setVoiceError(null);
    setTtsNotice(null);
    setLanguage(newLang);
  };

  const handleMicButtonClick = async () => {
    if (isListening) {
      recognizerRef.current?.stop();
      setIsListening(false);
      return;
    }

    setVoiceError(null);
    setApiError(null);
    setInterimTranscript('');
    handleStopSpeaking();

    if (!voiceSupported) {
      setVoiceError({
        code: 'unsupported',
        message: getVoiceErrorMessage('unsupported', language),
      });
      return;
    }

    // Explicitly request microphone permission before starting SpeechRecognition
    setIsRequestingMic(true);
    const perm = await requestMicrophonePermission();
    setIsRequestingMic(false);

    if (!perm.granted) {
      setVoiceError({
        code: perm.errorCode ?? 'permission-denied',
        message: getVoiceErrorMessage(perm.errorCode ?? 'permission-denied', language),
      });
      return;
    }

    if (!recognizerRef.current) {
      recognizerRef.current = new BrowserVoiceRecognizer();
    }

    recognizerRef.current.start(language, {
      onStart: () => {
        setIsListening(true);
        setInterimTranscript('');
      },
      onInterim: (interim) => {
        setInterimTranscript(interim);
      },
      onFinal: (finalText) => {
        setInterimTranscript('');
        void submitQuery(finalText, 'voice');
      },
      onError: (err) => {
        setIsListening(false);
        setInterimTranscript('');
        setVoiceError(err);
      },
      onEnd: () => {
        setIsListening(false);
      },
    });
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = textInput.trim();
    if (!cleaned || isProcessing) return;
    setTextInput('');
    void submitQuery(cleaned, 'text');
  };

  const handleQuickReply = (option: QuickReplyOption) => {
    if (isProcessing) return;
    void submitQuery(option.value, 'text');
  };

  const handleSelectExample = (example: ExampleQuestionItem) => {
    if (isProcessing) return;
    if (isListening) {
      recognizerRef.current?.abort();
      setIsListening(false);
    }
    setLanguage(example.language);
    setSession(INITIAL_SESSION);
    setLatestGuidance(null);
    conversationAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    void submitQuery(example.text, 'example', example.language, INITIAL_SESSION);
  };

  const handleSelectCropPrompt = (crop: CropCatalogItem) => {
    if (isProcessing) return;
    const promptText = crop.samplePrompt[language];
    setSession(INITIAL_SESSION);
    setLatestGuidance(null);
    conversationAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    void submitQuery(promptText, 'example', language, INITIAL_SESSION);
  };

  const handleStartNewQuestion = () => {
    if (isListening) {
      recognizerRef.current?.abort();
      setIsListening(false);
    }
    handleStopSpeaking();
    setSession(INITIAL_SESSION);
    setTurns([]);
    setLatestGuidance(null);
    setDetectedCropLabel(null);
    setDetectedSymptomLabel(null);
    setDetectedDuration(null);
    setInterimTranscript('');
    setVoiceError(null);
    setApiError(null);
    setTtsNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#162419]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAF9F5]/95 backdrop-blur-md border-b border-[#E4E8DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element Brand Wordmark */}
          <a
            href="#voice-desk"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#15522F] whitespace-nowrap shrink-0"
          >
            RythuMitra AI
          </a>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#425345]"
          >
            <a
              href="#voice-desk"
              className="hover:text-[#162419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navVoice}
            </a>
            <a
              href="#conversation"
              className="hover:text-[#162419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navConversation}
            </a>
            <a
              href="#examples"
              className="hover:text-[#162419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navExamples}
            </a>
            <a
              href="#crops"
              className="hover:text-[#162419] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navCrops}
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleStartNewQuestion}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#1D6B3E] hover:bg-[#15522F] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6B3E]"
            >
              {t.newQuestionBtn}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10 space-y-12 sm:space-y-16">
        {/* Section 1: Hero Voice Desk (2-Column Balanced Split on Desktop) */}
        <section id="voice-desk" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7">
              <VoiceConsole
                language={language}
                onLanguageChange={handleLanguageChange}
                voiceSupported={voiceSupported}
                isRequestingMic={isRequestingMic}
                isListening={isListening}
                isProcessing={isProcessing}
                isSpeaking={activeSpeakingTurnId !== null}
                autoSpeak={autoSpeak}
                onToggleAutoSpeak={() => setAutoSpeak((prev) => !prev)}
                onStopSpeaking={handleStopSpeaking}
                interimTranscript={interimTranscript}
                voiceError={voiceError}
                ttsNotice={ttsNotice}
                onMicButtonClick={() => void handleMicButtonClick()}
                textInput={textInput}
                onTextInputChange={setTextInput}
                onTextSubmit={handleTextSubmit}
              />
            </div>

            <div className="lg:col-span-5">
              <FieldContextPanel
                language={language}
                cropLabel={detectedCropLabel}
                symptomLabel={detectedSymptomLabel}
                durationText={detectedDuration}
              />
            </div>
          </div>

          {apiError && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-3 p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-sm"
            >
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span>{apiError}</span>
            </div>
          )}
        </section>

        {/* Section 2: Conversation Area & Agricultural Guidance Cards */}
        <div ref={conversationAnchorRef}>
          <ConversationFeed
            turns={turns}
            language={language}
            activeSpeakingTurnId={activeSpeakingTurnId}
            isProcessing={isProcessing}
            onSpeakTurn={(turn) => {
              if (turn.spokenText) {
                triggerSpeak(turn.id, turn.spokenText, turn.language);
              }
            }}
            onStopSpeaking={handleStopSpeaking}
            onQuickReply={handleQuickReply}
            onStartNewQuestion={handleStartNewQuestion}
          />

          {latestGuidance && <GuidanceCards guidance={latestGuidance} language={language} />}

          {latestGuidance && (
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#EEF5EF] border border-[#CFE0D2]">
              <p className="text-sm sm:text-[15px] font-medium text-[#163620]">
                {t.askAnotherPrompt}
              </p>
              <a
                href="#voice-desk"
                className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#1D6B3E] hover:bg-[#15522F] text-white text-sm font-semibold inline-flex items-center justify-center whitespace-nowrap shrink-0 transition-colors"
              >
                {t.speakSectionTitle}
              </a>
            </div>
          )}
        </div>

        {/* Section 3: Curated Example Questions */}
        <ExampleQuestions
          language={language}
          isProcessing={isProcessing}
          onSelectExample={handleSelectExample}
        />

        {/* Section 4: Featured Crops Botanical Guide */}
        <CropGuideGrid
          crops={crops}
          language={language}
          onSelectCropPrompt={handleSelectCropPrompt}
        />
      </main>

      {/* Quiet Clean Footer */}
      <footer className="mt-12 border-t border-[#E4E8DF] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs sm:text-sm text-[#566558]">
          <div>
            <p className="font-display font-semibold text-[#162419]">
              RythuMitra AI — Your Personal Voice-First Farm Companion
            </p>
            <p className="mt-1 max-w-2xl leading-relaxed">{t.footerNote}</p>
          </div>
          <div className="shrink-0 font-mono text-xs text-[#314435] tabular-nums">
            Kisan Call Centre · 1800-180-1551
          </div>
        </div>
      </footer>
    </div>
  );
}
