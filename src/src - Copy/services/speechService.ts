import { Language } from '../types';

// Web Speech API interface declarations
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

// Chrome (and some other browsers) load the voice list asynchronously.
// On the very first call, speechSynthesis.getVoices() can return an empty
// array even though voices exist, which used to make language matching
// silently fail and fall back to whatever the default voice was. This
// caches the voice list once populated and listens for the
// 'voiceschanged' event to pick it up as soon as it's ready.
let cachedVoices: SpeechSynthesisVoice[] = [];

function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices && voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  try {
    window.speechSynthesis.onvoiceschanged = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        cachedVoices = voices;
      }
    };
  } catch {
    // ignore if unsupported
  }
}

export const speechService = {
  // Check if Text-to-Speech is available
  isTtsSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  },

  // Check if Speech-to-Text is available
  isSttSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)
    );
  },

  // Speak text using SpeechSynthesis
  speak(
    text: string, 
    lang: Language = 'en', 
    onStart?: () => void,
    onEnd?: () => void, 
    onError?: (err: any) => void
  ): void {
    if (!this.isTtsSupported()) {
      if (onError) onError('Speech synthesis not supported in this browser.');
      return;
    }

    try {
      window.speechSynthesis.cancel(); // cancel any active speech

      const utterance = new SpeechSynthesisUtterance(text);

      // Select appropriate BCP-47 locale for the requested language.
      // Each language also lists acceptable fallback locale prefixes,
      // used ONLY if no voice for the primary locale is installed.
      let locale = 'en-IN';
      let langPrefix = 'en';
      let fallbackPrefixes: string[] = ['en'];

      if (lang === 'hi') {
        locale = 'hi-IN';
        langPrefix = 'hi';
        fallbackPrefixes = ['hi']; // do NOT fall back to English for Hindi
      } else if (lang === 'as') {
        locale = 'as-IN';
        langPrefix = 'as';
        // Most browsers/OSes have no Assamese TTS voice installed.
        // Hindi is linguistically closer than English for elderly Assamese
        // speakers, so prefer it before finally falling back to English.
        fallbackPrefixes = ['as', 'hi'];
      }

      utterance.lang = locale;
      utterance.rate = 0.88; // Gentle, clear tempo for elderly ears
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      // Try to find a voice that actually matches the requested language.
      // IMPORTANT: match by language prefix (e.g. "hi"), never by region
      // code alone (e.g. "IN"), otherwise an "en-IN" (English-India) voice
      // would incorrectly get selected when Hindi/Assamese was requested.
      const voices = getAvailableVoices();

      const findVoiceForPrefix = (prefix: string) =>
        voices.find(v => v.lang.toLowerCase() === `${prefix}-in`) ||
        voices.find(v => v.lang.toLowerCase().startsWith(`${prefix}-`)) ||
        voices.find(v => v.lang.toLowerCase() === prefix);

      let matchedVoice = findVoiceForPrefix(langPrefix);

      if (!matchedVoice) {
        for (const prefix of fallbackPrefixes) {
          matchedVoice = findVoiceForPrefix(prefix);
          if (matchedVoice) break;
        }
      }

      if (matchedVoice) {
        utterance.voice = matchedVoice;
        // Keep utterance.lang aligned with the voice we actually picked,
        // so the browser doesn't try to reconcile two different languages.
        utterance.lang = matchedVoice.lang;
      }
      // If no matching voice was found at all, we deliberately leave
      // utterance.voice unset (rather than forcing an English voice).
      // The browser will use utterance.lang ("hi-IN", "as-IN", etc.) to
      // pick its own best available system default for that language.

      utterance.onstart = () => {
        if (onStart) onStart();
      };

      utterance.onend = () => {
        if (onEnd) onEnd();
      };

      utterance.onerror = (e) => {
        console.warn('Speech synthesis error or cancelled:', e);
        if (onError) onError(e);
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('Speech synthesis error:', err);
      if (onError) onError(err);
    }
  },

  // Stop active speech
  stopSpeaking(): void {
    if (this.isTtsSupported()) {
      window.speechSynthesis.cancel();
    }
  },

  // Start Speech Recognition
  createRecognition(
    lang: Language = 'en',
    onResult: (transcript: string) => void,
    onError: (error: string) => void,
    onEnd: () => void
  ): any {
    if (!this.isSttSupported()) {
      onError('Speech recognition is not supported in this browser. Please use text input below.');
      return null;
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    let recognitionLang = 'en-IN';
    if (lang === 'hi') recognitionLang = 'hi-IN';
    if (lang === 'as') recognitionLang = 'as-IN';

    recognition.lang = recognitionLang;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognition.onerror = (event: any) => {
      let errMsg = 'Speech recognition error: ' + event.error;
      if (event.error === 'not-allowed') {
        errMsg = 'Microphone permission was denied. You can type your question below.';
      } else if (event.error === 'no-speech') {
        errMsg = 'No voice was detected. Please tap the microphone and speak again.';
      }
      onError(errMsg);
    };

    recognition.onend = () => {
      onEnd();
    };

    return recognition;
  }
};
