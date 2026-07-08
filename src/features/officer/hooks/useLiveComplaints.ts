import { useState, useEffect } from "react";
import { Complaint } from "@/src/types/complaint";
import { db } from "@/src/services/firebase/firestore";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export function useLiveComplaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const q = query(collection(db, "complaints"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Complaint));
      setComplaints(data);
      setLoading(false);
      setError(null);
    }, (err) => {
      console.error(err);
      setError(err as Error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { complaints, loading, error };
}
