// Web Speech API utility for voice input in Marathi, Hindi, English and Indian languages

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window;
}

export function getSpeechLangCode(appLang: string): string {
  switch (appLang) {
    case 'mr': return 'mr-IN';
    case 'hi': return 'hi-IN';
    case 'ta': return 'ta-IN';
    case 'te': return 'te-IN';
    case 'bn': return 'bn-IN';
    case 'gu': return 'gu-IN';
    case 'kn': return 'kn-IN';
    case 'pa': return 'pa-IN';
    case 'ur': return 'ur-IN';
    case 'es': return 'es-ES';
    case 'fr': return 'fr-FR';
    default: return 'en-IN';
  }
}

export function startSpeechRecognition(
  appLang: string,
  onResult: (transcript: string) => void,
  onEnd?: () => void,
  onError?: (error: any) => void
): { stop: () => void } | null {
  if (!isSpeechRecognitionSupported()) {
    if (onError) onError('Speech recognition is not supported in this browser.');
    return null;
  }

  try {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = getSpeechLangCode(appLang);
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: any) => {
      if (event.results && event.results[0] && event.results[0][0]) {
        const transcript = event.results[0][0].transcript;
        onResult(transcript);
      }
    };

    recognition.onerror = (event: any) => {
      console.warn('Speech recognition error:', event.error);
      if (onError) onError(event.error);
    };

    recognition.onend = () => {
      if (onEnd) onEnd();
    };

    recognition.start();

    return {
      stop: () => {
        try {
          recognition.stop();
        } catch (e) {
          // ignore
        }
      }
    };
  } catch (err) {
    console.error('Error starting speech recognition:', err);
    if (onError) onError(err);
    return null;
  }
}
