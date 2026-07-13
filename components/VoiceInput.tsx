
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff } from 'lucide-react';

interface VoiceInputProps {
  onTranscript: (text: string) => void;
  language: string;
}

export const VoiceInput: React.FC<VoiceInputProps> = ({ onTranscript, language }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
    }
    
    // Cleanup on unmount to prevent memory leaks and 'aborted' errors on navigation
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      // setIsListening(false) will be handled by onend
    }
  }, []);

  const startListening = useCallback(() => {
    if (!isSupported) return;

    // Abort previous instance if it exists to avoid conflicts
    if (recognitionRef.current) {
      recognitionRef.current.abort();
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    // Map app language codes to SpeechRecognition language codes
    const langMap: Record<string, string> = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'es': 'es-ES',
      'kn': 'kn-IN',
      'te': 'te-IN',
      'ml': 'ml-IN'
    };

    recognition.lang = langMap[language] || 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      onTranscript(transcript);
    };

    recognition.onerror = (event: any) => {
      // Ignore 'aborted' error as it often happens on manual stop or focus loss
      if (event.error !== 'aborted') {
        console.error("Speech recognition error", event.error);
      }
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    try {
      recognition.start();
    } catch (e) {
      console.error("Failed to start recognition", e);
      setIsListening(false);
    }
  }, [language, isSupported, onTranscript]);

  if (!isSupported) return null;

  return (
    <button
      type="button"
      onClick={isListening ? stopListening : startListening}
      className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${
        isListening 
          ? 'bg-blue-100 text-blue-600 animate-pulse ring-1 ring-blue-200' 
          : 'text-red-500 hover:bg-red-50 hover:text-red-600'
      }`}
      title={isListening ? "Stop listening" : "Click to speak"}
    >
      {isListening ? <Mic size={18} /> : <MicOff size={18} />}
    </button>
  );
};
