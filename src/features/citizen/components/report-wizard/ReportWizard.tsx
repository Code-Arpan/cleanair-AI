import { useState, useEffect } from "react";
import { LocationData } from "@/src/types/complaint";
import { useCreateComplaint } from "../../hooks/useCreateComplaint";
import { ImageUploadStep } from "./ImageUploadStep";
import { LocationStep } from "./LocationStep";
import { CategoryStep } from "./CategoryStep";
import { DescriptionStep } from "./DescriptionStep";
import { ReviewStep } from "./ReviewStep";
import { SuccessStep } from "./SuccessStep";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Step = "image" | "location" | "category" | "description" | "review" | "success";

export function ReportWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState<Step>("image");
  
  // Form State
  const [image, setImage] = useState<File | null>(null);
  const [location, setLocation] = useState<LocationData | null>(null);
  const [category, setCategory] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [complaintId, setComplaintId] = useState<string>("");

  const { verify, checkForDuplicates, submit, isVerifying, isSubmitting, verificationResult, duplicateId } = useCreateComplaint();

  const handleNext = async () => {
    switch (currentStep) {
      case "image": setCurrentStep("location"); break;
      case "location": setCurrentStep("category"); break;
      case "category": setCurrentStep("description"); break;
      case "description":
        setCurrentStep("review");
        // Fire async verification and duplicate check
        if (location) {
          verify(description, category, location, image);
        }
        break;
      case "review":
        if (location) {
          const id = await submit(description, category, location, image);
          if (id) {
            setComplaintId(id);
            setCurrentStep("success");
          }
        }
        break;
    }
  };

  const handleBack = () => {
    switch (currentStep) {
      case "location": setCurrentStep("image"); break;
      case "category": setCurrentStep("location"); break;
      case "description": setCurrentStep("category"); break;
      case "review": setCurrentStep("description"); break;
    }
  };

  const progress = {
    "image": 20,
    "location": 40,
    "category": 60,
    "description": 80,
    "review": 100,
    "success": 100
  }[currentStep];

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden min-h-[600px] flex flex-col relative">
      {currentStep !== "success" && (
        <>
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100 shrink-0">
            <h1 className="font-bold text-slate-900">Report Issue</h1>
            <button onClick={() => navigate("/citizen/dashboard")} className="p-2 -mr-2 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className="h-1 bg-slate-100 w-full">
            <div 
              className="h-full bg-emerald-500 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </>
      )}

      <div className="flex-1 p-6 sm:p-8 flex flex-col">
        {currentStep === "image" && (
          <ImageUploadStep image={image} setImage={setImage} onNext={handleNext} onCancel={() => navigate("/citizen/dashboard")} />
        )}
        {currentStep === "location" && (
          <LocationStep location={location} setLocation={setLocation} onNext={handleNext} onBack={handleBack} />
        )}
        {currentStep === "category" && (
          <CategoryStep category={category} setCategory={setCategory} onNext={handleNext} onBack={handleBack} />
        )}
        {currentStep === "description" && (
          <DescriptionStep description={description} setDescription={setDescription} onNext={handleNext} onBack={handleBack} />
        )}
        {currentStep === "review" && (
          <ReviewStep 
            image={image}
            location={location}
            category={category}
            description={description}
            verificationResult={verificationResult}
            isVerifying={isVerifying}
            isSubmitting={isSubmitting}
            onSubmit={handleNext}
            onBack={handleBack}
            duplicateFound={!!duplicateId}
          />
        )}
        {currentStep === "success" && (
          <SuccessStep complaintId={complaintId} isDuplicate={!!duplicateId} />
        )}
      </div>
    </div>
  );
}
