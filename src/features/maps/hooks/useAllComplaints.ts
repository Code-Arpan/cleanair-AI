import { useState, useEffect } from "react";
import { Complaint } from "@/src/types/complaint";
import { db } from "@/src/services/firebase/firestore";
import { collection, query, getDocs, orderBy, limit } from "firebase/firestore";

export function useAllComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let mounted = true;

    const fetchComplaints = async () => {
      try {
        setLoading(true);
        // In a real app we might want to filter by bounds or last 30 days
        const q = query(
          collection(db, "complaints"),
          orderBy("createdAt", "desc"),
          limit(100)
        );
        
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Complaint));
        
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
  }, []);

  return { complaints, loading, error };
}
