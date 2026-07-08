import { storage } from "@/src/services/firebase/storage";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

export const storageService = {
  uploadImage: async (file: File, path: string = "report-images"): Promise<string> => {
    // Basic compression/resizing can be done here or before calling this function
    const filename = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "")}`;
    const storageRef = ref(storage, `${path}/${filename}`);
    
    // Convert to webp if possible, or just upload directly for simplicity
    const uploadTask = uploadBytesResumable(storageRef, file);

    return new Promise((resolve, reject) => {
      uploadTask.on(
        "state_changed",
        null,
        (error) => reject(error),
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadURL);
        }
      );
    });
  }
};
