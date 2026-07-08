import React from "react";
import { UserAccessibility } from "@/src/types/user";

export function AccessibilityStep({
  accessibility,
  setAccessibility,
}: {
  accessibility: UserAccessibility;
  setAccessibility: React.Dispatch<React.SetStateAction<UserAccessibility>>;
}) {
  const toggle = (key: keyof UserAccessibility) => {
    setAccessibility((p) => ({ ...p, [key]: !p[key] }));
  };

  const options = [
    { key: "largeText", title: "Large Text", desc: "Increase font size across the platform" },
    { key: "highContrast", title: "High Contrast", desc: "Enhance color contrast for better visibility" },
    { key: "voiceAssistance", title: "Voice Assistance", desc: "Enable text-to-speech for alerts" },
    { key: "screenReader", title: "Screen Reader Support", desc: "Optimize UI for screen readers" },
    { key: "reduceMotion", title: "Reduce Motion", desc: "Minimize UI animations and transitions" },
  ];

  return (
    <div className="space-y-3">
      {options.map(({ key, title, desc }) => (
        <label
          key={key}
          className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
            accessibility[key as keyof UserAccessibility]
              ? "border-emerald-600 bg-emerald-50"
              : "border-slate-200 hover:border-slate-300"
          }`}
        >
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
            checked={!!accessibility[key as keyof UserAccessibility]}
            onChange={() => toggle(key as keyof UserAccessibility)}
          />
          <div>
            <h4 className={`font-medium ${accessibility[key as keyof UserAccessibility] ? "text-emerald-900" : "text-slate-900"}`}>
              {title}
            </h4>
            <p className="text-sm text-slate-500">{desc}</p>
          </div>
        </label>
      ))}
    </div>
  );
}
