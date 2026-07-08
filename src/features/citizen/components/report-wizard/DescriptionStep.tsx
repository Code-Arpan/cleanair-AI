import React, { useState, useEffect } from "react";
import { Mic, MicOff, AlertCircle } from "lucide-react";
import { voiceInputService } from "@/src/features/citizen/services/voiceInputService";

interface DescriptionStepProps {
  description: string;
  setDescription: React.Dispatch<React.SetStateAction<string>>;
  onNext: () => void;
  onBack: () => void;
}

export function DescriptionStep({ description, setDescription, onNext, onBack }: DescriptionStepProps) {
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const maxChars = 250;

  useEffect(() => {
    return () => {
      if (recognition) {
        voiceInputService.stopListening(recognition);
      }
    };
  }, [recognition]);

  const toggleListening = () => {
    setError(null);
    if (isListening) {
      voiceInputService.stopListening(recognition);
      setIsListening(false);
    } else {
      const rec = voiceInputService.startListening(
        (text) => {
          setDescription((prev: string) => {
            const newText = prev ? `${prev} ${text}` : text;
            return newText.substring(0, maxChars);
          });
        },
        (err) => {
          setError(err);
          setIsListening(false);
        },
        () => {
          setIsListening(false);
        }
      );
      if (rec) {
        setRecognition(rec);
        setIsListening(true);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Description</h2>
        <p className="text-slate-500">Briefly describe the issue</p>
      </div>

      <div className="relative">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value.substring(0, maxChars))}
          placeholder="E.g. Large pile of plastic being burned near the empty lot..."
          className="w-full h-40 p-4 bg-slate-50 border-2 border-slate-200 rounded-2xl focus:border-emerald-500 focus:ring-0 resize-none transition-colors"
        />
        <div className="absolute bottom-4 right-4 text-xs font-semibold text-slate-400">
          {description.length}/{maxChars}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 text-rose-600 text-sm font-medium bg-rose-50 p-3 rounded-xl">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}

      <button
        onClick={toggleListening}
        type="button"
        className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 font-bold transition-all ${
          isListening 
            ? "bg-rose-100 text-rose-700 animate-pulse" 
            : "bg-slate-100 text-slate-700 hover:bg-slate-200"
        }`}
      >
        {isListening ? (
          <>
            <MicOff className="w-5 h-5" /> Stop Recording
          </>
        ) : (
          <>
            <Mic className="w-5 h-5" /> Tap to Speak
          </>
        )}
      </button>

      <div className="flex gap-4 pt-4">
        <button onClick={onBack} className="flex-1 py-4 font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition-colors">
          Back
        </button>
        <button 
          onClick={onNext} 
          disabled={!description.trim()}
          className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-2xl shadow-sm transition-colors"
        >
          Review
        </button>
      </div>
    </div>
  );
}
