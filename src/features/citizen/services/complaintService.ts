import { db } from "@/src/services/firebase/firestore";
import { collection, addDoc, doc, updateDoc, increment, getDocs, query, orderBy, limit, where } from "firebase/firestore";
import { Complaint } from "@/src/types/complaint";

export const complaintService = {
  createComplaint: async (complaintData: Omit<Complaint, "id">): Promise<string> => {
    const docRef = await addDoc(collection(db, "complaints"), complaintData);
    return docRef.id;
  },

  supportExistingComplaint: async (complaintId: string, userId: string): Promise<void> => {
    const complaintRef = doc(db, "complaints", complaintId);
    await updateDoc(complaintRef, {
      upvotes: increment(1)
      // Ideally also track who upvoted to prevent multiple upvotes
    });
  },

  getMyReports: async (userId: string, count: number = 50): Promise<Complaint[]> => {
    const q = query(
      collection(db, "complaints"),
      where("createdBy", "==", userId)
    );
    
    const snapshot = await getDocs(q);
    const results = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Complaint));
    return results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, count);
  }
};
