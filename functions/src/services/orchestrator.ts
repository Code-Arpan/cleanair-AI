import { verifyComplaint } from "../ai/verify";
import { summarizeComplaint } from "../ai/summary";
import { calculatePriority } from "../ai/priority";
import { recommendDepartment } from "../ai/department";
import { recommendVehicle } from "../ai/vehicle";
import { detectDuplicate } from "../ai/duplicate";

export interface ProcessComplaintInput {
  title: string;
  category: string;
  description: string;
  locationStr: string;
  upvotes?: number;
  nearbyComplaints?: { id: string, desc: string }[];
}

export async function processComplaintOrchestrator(input: ProcessComplaintInput) {
  try {
    const { title, category, description, locationStr, upvotes = 0, nearbyComplaints = [] } = input;
    
    // 1. Verify
    const verification = await verifyComplaint(title, category, description);
    
    // 2. Duplicate Detection (Can happen in parallel with others)
    const duplicatePromise = detectDuplicate(description, nearbyComplaints);
    
    // 3. Summarize
    const summaryPromise = summarizeComplaint(title, description);
    
    // 4. Priority
    const priorityPromise = calculatePriority(title, category, description, locationStr, upvotes);
    
    // 5. Department Routing
    const departmentPromise = recommendDepartment(title, category, description);

    // Await parallel tasks
    const [duplicate, summary, priority, department] = await Promise.all([
      duplicatePromise,
      summaryPromise,
      priorityPromise,
      departmentPromise
    ]);

    // 6. Vehicle (depends on department)
    let vehicle = null;
    if (department.department) {
      vehicle = await recommendVehicle(department.department, category, description);
    }

    // Combine results
    return {
      verification,
      duplicate,
      summary,
      priority,
      department,
      vehicle,
      confidence: Math.min(verification.confidence || 0, department.confidence || 0)
    };
  } catch (error) {
    console.error("Orchestrator failed:", error);
    throw new Error("AI Orchestration failed. " + (error as any).message);
  }
}