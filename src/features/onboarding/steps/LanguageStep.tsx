import React from "react";

const languages = [
  "English", "Hindi", "Bengali", "Tamil", "Telugu", 
  "Kannada", "Malayalam", "Marathi", "Gujarati", "Punjabi"
];

export function LanguageStep({
  language,
  setLanguage,
}: {
  language: string;
  setLanguage: React.Dispatch<React.SetStateAction<string>>;
}) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {languages.map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`p-4 rounded-xl border-2 transition-all text-left font-medium ${
            language === lang
              ? "border-emerald-600 bg-emerald-50 text-emerald-900"
              : "border-slate-200 hover:border-emerald-300 hover:bg-slate-50 text-slate-700"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
