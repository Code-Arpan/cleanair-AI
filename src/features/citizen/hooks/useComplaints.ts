import { useState, useEffect } from "react";
import { Complaint } from "@/src/types/complaint";
import { complaintService } from "../services/complaintService";
import { useAuth } from "@/src/features/auth/AuthContext";

export function useComplaints() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchComplaints = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      
      try {
        setLoading(true);
        const data = await complaintService.getMyReports(user.uid);
        if (mounted) {
          setComplaints(data);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err as Error);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchComplaints();

    return () => {
      mounted = false;
    };
  }, [user]);

  return { complaints, loading, error };
}
