import { useState } from "react";
import { db } from "@/src/services/firebase/firestore";
import { auth } from "@/src/services/firebase/auth";
import { collection, writeBatch, doc } from "firebase/firestore";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { userService } from "@/src/services/user/userService";
import { Button } from "@/src/components/ui/Button";
import { Loader2, CheckCircle2, AlertTriangle, UserPlus } from "lucide-react";
import { Complaint } from "@/src/types/complaint";
import { generateDemoComplaints } from "@/src/utils/demoDataGenerator";
import { useNavigate } from "react-router-dom";

export function SeedDataPage() {
  const [loading, setLoading] = useState(false);
  const [officerLoading, setOfficerLoading] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSeed = async () => {
    setLoading(true);
    setStatus("Generating demo data...");
    setError(null);
    try {
      const demoComplaints = generateDemoComplaints(100);
      
      setStatus("Writing to Firestore (this may take a minute)...");
      const batch = writeBatch(db);
      const complaintsCol = collection(db, "complaints");
      
      demoComplaints.forEach((comp) => {
        const docRef = doc(complaintsCol);
        const data: Omit<Complaint, "id"> = { ...comp };
        batch.set(docRef, data);
      });
      
      await batch.commit();
      
      setStatus("Successfully seeded 100 complaints!");
    } catch (e: any) {
      console.error(e);
      setError(e.message || "Failed to seed data");
      setStatus(null);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateOfficer = async () => {
    setOfficerLoading(true);
    setStatus("Creating demo officer...");
    setError(null);
    try {
      const email = "officer@municipality.gov";
      const password = "password123";
      
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      
      await userService.createUser(
        userCredential.user.uid,
        email,
        "Demo Officer",
        null,
        "OFFICER"
      );
      
      setStatus(`Officer created! Email: ${email}, Password: ${password}`);
    } catch (e: any) {
      if (e.code === 'auth/email-already-in-use') {
        setStatus("Officer already exists! Email: officer@municipality.gov, Password: password123");
      } else {
        console.error(e);
        setError(e.message || "Failed to create officer");
        setStatus(null);
      }
    } finally {
      setOfficerLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white max-w-md w-full rounded-2xl shadow-xl border border-slate-200 p-8 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-blue-600" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Hackathon Demo Seeder</h1>
        <p className="text-slate-500 mb-8">
          This will generate and upload 100 realistic demo complaints to Firestore for the Analytics and Command Center demo.
        </p>
        
        {error && (
          <div className="mb-6 p-4 bg-rose-50 text-rose-700 rounded-lg text-sm border border-rose-200">
            {error}
          </div>
        )}
        
        {status && !error && (
          <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 rounded-lg text-sm border border-emerald-200 flex flex-col items-center justify-center gap-2 font-medium break-all">
            <div className="flex items-center gap-2">
              {loading || officerLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              {status}
            </div>
          </div>
        )}
        
        <div className="flex flex-col gap-3">
          <Button 
            size="lg" 
            className="w-full bg-blue-600 hover:bg-blue-700" 
            onClick={handleSeed}
            disabled={loading || officerLoading}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Seeding Data...
              </>
            ) : (
              "Generate Demo Data"
            )}
          </Button>

          <Button 
            size="lg" 
            className="w-full bg-emerald-600 hover:bg-emerald-700" 
            onClick={handleCreateOfficer}
            disabled={loading || officerLoading}
          >
            {officerLoading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Creating Officer...
              </>
            ) : (
              <>
                <UserPlus className="w-5 h-5 mr-2" />
                Create Demo Officer Account
              </>
            )}
          </Button>

          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => navigate("/")}
            disabled={loading || officerLoading}
          >
            Return to App
          </Button>
        </div>
      </div>
    </div>
  );
}
