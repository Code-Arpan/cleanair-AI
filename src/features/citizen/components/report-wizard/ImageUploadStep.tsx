import React, { useState, useRef } from "react";
import { Upload, X, Camera, Image as ImageIcon, Trash2 } from "lucide-react";

interface ImageUploadStepProps {
  image: File | null;
  setImage: (file: File | null) => void;
  onNext: () => void;
  onCancel: () => void;
}

export function ImageUploadStep({ image, setImage, onNext, onCancel }: ImageUploadStepProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(image ? URL.createObjectURL(image) : null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      if (file.size > 10 * 1024 * 1024) {
        alert("Image must be less than 10MB");
        return;
      }
      setImage(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Upload Photo</h2>
        <p className="text-slate-500">Provide visual evidence of the issue (optional)</p>
      </div>

      {!previewUrl ? (
        <div 
          className={`border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center text-center transition-colors ${
            dragActive ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
            <Camera className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="font-semibold text-slate-900 mb-1">Tap to take photo or upload</h3>
          <p className="text-sm text-slate-500 mb-4">or drag and drop here (Max 10MB)</p>
          <input 
            type="file" 
            accept="image/*" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          />
        </div>
      ) : (
        <div className="relative rounded-3xl overflow-hidden bg-slate-100 aspect-video">
          <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
          <button 
            onClick={() => { setImage(null); setPreviewUrl(null); }}
            className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      )}

      <div className="flex gap-4 pt-4">
        <button onClick={onCancel} className="flex-1 py-4 font-semibold text-slate-600 hover:bg-slate-100 rounded-2xl transition-colors">
          Cancel
        </button>
        <button onClick={onNext} className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-2xl shadow-sm transition-colors">
          {image ? "Continue" : "Skip without Photo"}
        </button>
      </div>
    </div>
  );
}
