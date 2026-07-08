import { useState, useEffect } from "react";
import { Dispatch } from "@/src/types/dispatch";
import { db } from "@/src/services/firebase/firestore";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";

export function useLiveDispatches() {
  const [dispatches, setDispatches] = useState<Dispatch[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "dispatches"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Dispatch));
      setDispatches(data);
      setLoading(false);
    }, (err) => {
      console.error(err);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return { dispatches, loading };
}
