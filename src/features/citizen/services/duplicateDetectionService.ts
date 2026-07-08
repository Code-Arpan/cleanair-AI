import { db } from "@/src/services/firebase/firestore";
import { collection, query, where, getDocs, Timestamp } from "firebase/firestore";
import { LocationData, Complaint } from "@/src/types/complaint";

// Calculate distance using Haversine formula
function getDistanceFromLatLonInMeters(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371e3; // Radius of the earth in m
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1); 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
    Math.sin(dLon/2) * Math.sin(dLon/2)
    ; 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in m
  return d;
}

function deg2rad(deg: number) {
  return deg * (Math.PI/180);
}

export const duplicateDetectionService = {
  findDuplicates: async (location: LocationData, category: string): Promise<Complaint[]> => {
    // 24 hours ago
    const yesterday = new Date();
    yesterday.setHours(yesterday.getHours() - 24);

    const complaintsRef = collection(db, "complaints");
    const q = query(
      complaintsRef, 
      where("category", "==", category),
      where("createdAt", ">=", yesterday.toISOString()) // String comparison works if ISO format is used
    );

    try {
      const querySnapshot = await getDocs(q);
      const recentComplaints: Complaint[] = [];
      querySnapshot.forEach((doc) => {
        recentComplaints.push({ id: doc.id, ...doc.data() } as Complaint);
      });

      // Filter by 200m radius
      const duplicates = recentComplaints.filter(complaint => {
        const distance = getDistanceFromLatLonInMeters(
          location.latitude, 
          location.longitude, 
          complaint.location.latitude, 
          complaint.location.longitude
        );
        return distance <= 200;
      });

      return duplicates;
    } catch (error) {
      console.error("Error finding duplicates:", error);
      return [];
    }
  }
};
