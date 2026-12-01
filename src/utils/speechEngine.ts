import type { LanguageCode } from '../types/advisor';

export type VoiceErrorCode =
  | 'unsupported'
  | 'permission-denied'
  | 'no-speech'
  | 'audio-capture'
  | 'network'
  | 'aborted'
  | 'unclear'
  | 'unknown';

export interface VoiceErrorInfo {
  code: VoiceErrorCode;
  message: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
  message?: string;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  }
}

export function getBcp47Tag(lang: LanguageCode): string {
  if (lang === 'te') return 'te-IN';
  if (lang === 'hi') return 'hi-IN';
  return 'en-IN';
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return typeof window.speechSynthesis !== 'undefined';
}

export function getVoiceErrorMessage(code: VoiceErrorCode, lang: LanguageCode): string {
  const messages: Record<VoiceErrorCode, Record<LanguageCode, string>> = {
    unsupported: {
      en: 'Voice recognition is not supported in this browser. Please use Chrome or Edge for voice input, or type your question in the text box below.',
      te: 'ఈ బ్రౌజర్‌లో వాయిస్ గుర్తింపు సదుపాయం లేదు. దయచేసి Chrome లేదా Edge వాడండి, లేదా కింది టెక్స్ట్ బాక్స్‌లో మీ ప్రశ్నను టైప్ చేయండి.',
      hi: 'इस ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। कृपया Chrome या Edge का उपयोग करें, या नीचे दिए गए टेक्स्ट बॉक्स में अपना सवाल लिखें।',
    },
    'permission-denied': {
      en: 'Microphone access was denied. Please allow microphone permission in your browser settings and try again, or use the text input box below.',
      te: 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. దయచేసి మీ బ్రౌజర్ సెట్టింగ్స్‌లో మైక్రోఫోన్ అనుమతి ఇచ్చి మళ్ళీ ప్రయత్నించండి, లేదా కింద టైప్ చేయండి.',
      hi: 'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग्स में माइक्रोफ़ोन की अनुमति दें या नीचे टेक्स्ट बॉक्स में लिखकर पूछें।',
    },
    'no-speech': {
      en: 'No clear speech was detected. Please move closer to the microphone in a quieter spot and speak again, or type your question below.',
      te: 'మాటలు స్పష్టంగా వినిపించలేదు. దయచేసి మైక్‌కు దగ్గరగా స్పష్టంగా మళ్ళీ మాట్లాడండి లేదా కింద టైప్ చేయండి.',
      hi: 'कोई स्पष्ट आवाज़ नहीं सुनाई दी। कृपया माइक के पास साफ शब्दों में फिर से बोलें या नीचे लिखें।',
    },
    'audio-capture': {
      en: 'No working microphone was detected on this device. Please connect a microphone or use the text input below.',
      te: 'ఈ పరికరంలో పనిచేసే మైక్రోఫోన్ కనుగొనబడలేదు. దయచేసి మైక్రోఫోన్ కనెక్ట్ చేయండి లేదా కింది టెక్స్ట్ ఇన్‌పుట్ వాడండి.',
      hi: 'इस डिवाइस पर कोई सक्रिय माइक्रोफ़ोन नहीं मिला। कृपया माइक्रोफ़ोन जोड़ें या नीचे टेक्स्ट विकल्प का उपयोग करें।',
    },
    network: {
      en: 'Browser speech recognition encountered a network issue. Check your internet connection or use the text input below (which works locally).',
      te: 'బ్రౌజర్ వాయిస్ సేవలో నెట్‌వర్క్ సమస్య వచ్చింది. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా కింది టెక్స్ట్ బాక్స్ ద్వారా అడగండి.',
      hi: 'ब्राउज़र की वॉइस सेवा में नेटवर्क समस्या आई। कृपया दोबारा कोशिश करें या नीचे टेक्स्ट बॉक्स में लिखकर पूछें।',
    },
    aborted: {
      en: 'Listening stopped before speech finished. Tap the microphone whenever you are ready to try again.',
      te: 'మాటలు పూర్తి కాకముందే వినడం ఆగిపోయింది. సిద్ధమైనప్పుడు మళ్ళీ మైక్ నొక్కండి.',
      hi: 'बात पूरी होने से पहले सुनना बंद हो गया। दोबारा कोशिश करने के लिए माइक दबाएं।',
    },
    unclear: {
      en: 'Speech was too brief or unclear due to background noise. Please speak clearly again or type your crop issue below.',
      te: 'చుట్టుపక్కల శబ్దం వల్ల మాటలు స్పష్టంగా అర్థం కాలేదు. దయచేసి మళ్ళీ స్పష్టంగా మాట్లాడండి లేదా కింద టైప్ చేయండి.',
      hi: 'आसपास के शोर के कारण आवाज़ साफ नहीं समझी जा सकी। कृपया फिर से साफ बोलें या नीचे लिखें।',
    },
    unknown: {
      en: 'Speech recognition could not complete. Please retry with the microphone or use the text input below.',
      te: 'వాయిస్ గుర్తింపు పూర్తి కాలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి లేదా కింద టైప్ చేయండి.',
      hi: 'आवाज़ पहचान पूरी नहीं हो सकी। कृपया फिर से कोशिश करें या नीचे लिखें।',
    },
  };

  return messages[code][lang];
}

export async function requestMicrophonePermission(): Promise<{ granted: boolean; errorCode?: VoiceErrorCode }> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    // Some browsers allow SpeechRecognition to prompt natively even without mediaDevices exposed
    return { granted: true };
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    // Immediately release tracks so SpeechRecognition has exclusive microphone access
    stream.getTracks().forEach((track) => track.stop());
    return { granted: true };
  } catch (err) {
    const domErr = err as { name?: string };
    if (domErr?.name === 'NotAllowedError' || domErr?.name === 'PermissionDeniedError' || domErr?.name === 'SecurityError') {
      return { granted: false, errorCode: 'permission-denied' };
    }
    if (domErr?.name === 'NotFoundError' || domErr?.name === 'DevicesNotFoundError') {
      return { granted: false, errorCode: 'audio-capture' };
    }
    return { granted: false, errorCode: 'unknown' };
  }
}

export interface RecognitionSessionCallbacks {
  onStart: () => void;
  onInterim: (interimText: string) => void;
  onFinal: (finalText: string) => void;
  onError: (error: VoiceErrorInfo) => void;
  onEnd: () => void;
}

export class BrowserVoiceRecognizer {
  private recognition: SpeechRecognitionLike | null = null;
  private isListening = false;
  private latestFinalTranscript = '';
  private latestInterimTranscript = '';
  private hadError = false;
  private userStopped = false;

  public start(language: LanguageCode, callbacks: RecognitionSessionCallbacks): boolean {
    if (!isSpeechRecognitionSupported()) {
      callbacks.onError({
        code: 'unsupported',
        message: getVoiceErrorMessage('unsupported', language),
      });
      return false;
    }

    this.stop();
    this.latestFinalTranscript = '';
    this.latestInterimTranscript = '';
    this.hadError = false;
    this.userStopped = false;

    const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition!;
    const recognition = new Ctor();
    recognition.lang = getBcp47Tag(language);
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      this.isListening = true;
      callbacks.onStart();
    };

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      let finalChunk = '';
      let interimChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        const phrase = result?.[0]?.transcript ?? '';
        if (result.isFinal) {
          finalChunk += phrase;
        } else {
          interimChunk += phrase;
        }
      }

      if (finalChunk.trim()) {
        this.latestFinalTranscript = `${this.latestFinalTranscript} ${finalChunk}`.trim();
      }
      this.latestInterimTranscript = interimChunk.trim();

      const combinedPreview = `${this.latestFinalTranscript} ${this.latestInterimTranscript}`.trim();
      if (combinedPreview) {
        callbacks.onInterim(combinedPreview);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
      this.hadError = true;
      const errName = event.error;

      let code: VoiceErrorCode = 'unknown';
      if (errName === 'not-allowed' || errName === 'service-not-allowed') {
        code = 'permission-denied';
      } else if (errName === 'no-speech') {
        code = 'no-speech';
      } else if (errName === 'audio-capture') {
        code = 'audio-capture';
      } else if (errName === 'network') {
        code = 'network';
      } else if (errName === 'aborted') {
        // Ignore aborted if the user manually clicked Stop
        if (this.userStopped) return;
        code = 'aborted';
      }

      callbacks.onError({
        code,
        message: getVoiceErrorMessage(code, language),
      });
    };

    recognition.onend = () => {
      this.isListening = false;
      const resolved = (this.latestFinalTranscript || this.latestInterimTranscript).trim();

      if (!this.hadError) {
        if (resolved.length >= 2) {
          callbacks.onFinal(resolved);
        } else if (!this.userStopped) {
          callbacks.onError({
            code: 'unclear',
            message: getVoiceErrorMessage('unclear', language),
          });
        }
      }

      callbacks.onEnd();
    };

    this.recognition = recognition;

    try {
      recognition.start();
      return true;
    } catch {
      this.isListening = false;
      callbacks.onError({
        code: 'unknown',
        message: getVoiceErrorMessage('unknown', language),
      });
      return false;
    }
  }

  public stop(): void {
    if (this.recognition && this.isListening) {
      this.userStopped = true;
      try {
        this.recognition.stop();
      } catch {
        // Ignore stop errors if already ended
      }
    }
    this.isListening = false;
  }

  public abort(): void {
    if (this.recognition) {
      this.userStopped = true;
      try {
        this.recognition.abort();
      } catch {
        // Ignore abort errors
      }
    }
    this.isListening = false;
  }
}

export function stopSpeaking(): void {
  if (!isSpeechSynthesisSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser synthesis cancel edge cases
  }
}

export function speakText(
  text: string,
  language: LanguageCode,
  callbacks?: {
    onStart?: () => void;
    onEnd?: () => void;
    onNoNativeVoice?: () => void;
  }
): boolean {
  if (!isSpeechSynthesisSupported() || !text.trim()) {
    callbacks?.onNoNativeVoice?.();
    return false;
  }

  stopSpeaking();

  const synth = window.speechSynthesis;
  const voices = synth.getVoices();
  const targetTag = getBcp47Tag(language).toLowerCase();
  const langPrefix = language.toLowerCase();

  const matchedVoice =
    voices.find((v) => v.lang.toLowerCase() === targetTag) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(`${langPrefix}-`)) ||
    voices.find((v) => v.lang.toLowerCase() === langPrefix) ||
    (language === 'en' ? voices.find((v) => v.lang.toLowerCase().startsWith('en')) : undefined);

  if (!matchedVoice && language !== 'en' && voices.length > 0) {
    callbacks?.onNoNativeVoice?.();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = getBcp47Tag(language);
  if (matchedVoice) {
    utterance.voice = matchedVoice;
  }
  utterance.rate = 0.96;
  utterance.pitch = 1.0;

  utterance.onstart = () => callbacks?.onStart?.();
  utterance.onend = () => callbacks?.onEnd?.();
  utterance.onerror = () => callbacks?.onEnd?.();

  try {
    synth.speak(utterance);
    return true;
  } catch {
    callbacks?.onEnd?.();
    return false;
  }
}
