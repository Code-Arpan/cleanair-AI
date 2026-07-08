import { useState } from "react";
import { LocationData, Complaint } from "@/src/types/complaint";
import { useAuth } from "@/src/features/auth/AuthContext";
import { complaintService } from "../services/complaintService";
import { storageService } from "../services/storageService";
import { duplicateDetectionService } from "../services/duplicateDetectionService";
import { useAI } from "@/src/hooks/useAI";
import { useToast } from "@/src/components/ui/Toast";

export function useCreateComplaint() {
  const { user } = useAuth();
  const { addToast } = useToast();
  const { processComplaint, loading: isProcessing } = useAI();
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verificationResult, setVerificationResult] = useState<any | null>(null);
  const [duplicateId, setDuplicateId] = useState<string | null>(null);

  const verify = async (description: string, category: string, location: LocationData, image?: File | null) => {
    setIsVerifying(true);
    try {
      // 1. Fetch nearby complaints to pass to the AI
      const nearby = await duplicateDetectionService.findDuplicates(location, category);
      const nearbyDocs = nearby.map(c => ({ id: c.id, desc: c.description }));

      // 2. Call AI Orchestrator
      const locationStr = `${location.latitude}, ${location.longitude}`;
      const result = await processComplaint({
        title: `${category} Incident`,
        category,
        description,
        locationStr,
        nearbyComplaints: nearbyDocs
      });

      setVerificationResult(result);
      
      if (result?.duplicate?.isDuplicate && result?.duplicate?.matchedComplaintId) {
        setDuplicateId(result.duplicate.matchedComplaintId);
      }
    } catch (error) {
      console.error("AI processing failed", error);
      addToast({ title: "AI Verification failed, continuing with standard processing.", type: "warning" });
    } finally {
      setIsVerifying(false);
    }
  };

  const checkForDuplicates = async (location: LocationData, category: string) => {
    // This is now handled within verify() via AI orchestrator,
    // but keeping it to satisfy ReportWizard's interface if needed.
    // Or we can let ReportWizard just call verify. 
    return false;
  };

  const submit = async (
    description: string,
    category: string,
    location: LocationData,
    image: File | null
  ): Promise<string | null> => {
    if (!user) {
      addToast({ title: "You must be logged in to report.", type: "error" });
      return null;
    }

    setIsSubmitting(true);
    try {
      let imageUrl = "";
      if (image) {
        imageUrl = await storageService.uploadImage(image);
      }

      if (duplicateId) {
        await complaintService.supportExistingComplaint(duplicateId, user.uid);
        addToast({ title: "Support added to existing report", type: "success" });
        return duplicateId;
      }

      const complaintData: Omit<Complaint, "id"> = {
        title: `${category} Incident`,
        description,
        category,
        imageUrl,
        status: "Reported",
        priority: verificationResult?.priority?.priority || "Medium",
        priorityReason: verificationResult?.priority?.reason || null,
        location,
        createdBy: user.uid,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        upvotes: 1,
        assignedDepartment: verificationResult?.department?.department || null,
        recommendedVehicle: verificationResult?.vehicle?.vehicle || null,
        aiSummary: verificationResult?.summary?.shortSummary || null,
        verified: verificationResult?.verification?.verified || false,
        timeline: [
          { status: "Reported", timestamp: new Date().toISOString() },
          ...(verificationResult?.verification?.verified ? [{ status: "AI Verified", timestamp: new Date().toISOString() }] : [])
        ]
      };

      // Strip any properties that ended up being exactly `undefined` 
      // (Firebase does not allow `undefined`, `null` is okay)
      Object.keys(complaintData).forEach(key => {
        if ((complaintData as any)[key] === undefined) {
          delete (complaintData as any)[key];
        }
      });

      const id = await complaintService.createComplaint(complaintData);
      addToast({ title: "Report submitted successfully!", type: "success" });
      return id;
    } catch (error) {
      console.error("Submission failed", error);
      addToast({ title: "Failed to submit report. Please try again.", type: "error" });
      return null;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    verify,
    checkForDuplicates,
    submit,
    isVerifying,
    isSubmitting,
    verificationResult,
    duplicateId
  };
}
