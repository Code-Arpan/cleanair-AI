import { useState } from "react";
import { Complaint } from "@/src/types/complaint";
import { dispatchService } from "../services/dispatchService";
import {
  Send,
  CheckCircle2,
  Loader2,
  AlertCircle,
  MessageCircle,
  Phone,
  XCircle
} from "lucide-react";
import { useAuth } from "@/src/features/auth/AuthContext";
import { useToast } from "@/src/components/ui/Toast";

const DEPARTMENTS = [
  "Sanitation",
  "Waste Management",
  "Water Mist Team",
  "Road Cleaning",
  "Environmental Monitoring",
  "Emergency Response"
];

const VEHICLES = [
  "Water Mist Truck",
  "Garbage Truck",
  "Cleaning Crew",
  "Inspection Team",
  "Emergency Team"
];

interface DispatchPanelProps {
  complaint: Complaint;
}

interface DispatchResult {
  dispatchId: string;
  messageId: string;
  recipient: string;
}

export function DispatchPanel({ complaint }: DispatchPanelProps) {
  const { user } = useAuth();
  const { addToast } = useToast();
  const [department, setDepartment] = useState(complaint.assignedDepartment || "");
  const [vehicle, setVehicle] = useState(complaint.recommendedVehicle || "");
  const [recipientPhone, setRecipientPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [resolving, setResolving] = useState(false);
  const [dispatchResult, setDispatchResult] = useState<DispatchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const isDispatched = complaint.status === "Investigating";
  const isResolved = complaint.status === "Resolved";

  const handleDispatch = async () => {
    if (!department || !vehicle) {
      setError("Please select both a department and a vehicle resource.");
      return;
    }
    if (!recipientPhone.trim()) {
      setError("Please enter the field team WhatsApp number.");
      return;
    }
    if (!user) return;

    setLoading(true);
    setError(null);
    try {
      const result = await dispatchService.createDispatch(
        complaint.id,
        department,
        vehicle,
        user.uid,
        recipientPhone.trim()
      );
      setDispatchResult(result);
      addToast({ title: "✅ WhatsApp dispatch sent to field team", type: "success" });
    } catch (err: any) {
      setError(err.message || "Failed to dispatch resource. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async () => {
    if (!user) return;
    setResolving(true);
    try {
      await dispatchService.updateDispatchStatus(
        complaint.id,
        "Resolved",
        user.uid,
        "Verified completion via officer portal."
      );
      addToast({ title: "✅ Incident verified and resolved", type: "success" });
    } catch (err: any) {
      setError(err.message || "Failed to resolve. Please try again.");
    } finally {
      setResolving(false);
    }
  };

  // ── Resolved state ──────────────────────────────────────────────────────────
  if (isResolved) {
    return (
      <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-6 text-center space-y-3">
        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
        <h4 className="font-bold text-emerald-900">Incident Resolved</h4>
        <p className="text-sm text-emerald-700">
          This complaint has been closed successfully.
        </p>
      </div>
    );
  }

  // ── Dispatched / just sent state ────────────────────────────────────────────
  if (dispatchResult || isDispatched) {
    return (
      <div className="bg-blue-50 border border-blue-100 rounded-xl overflow-hidden">
        <div className="bg-blue-600 px-5 py-3 flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-white" />
          <h4 className="font-bold text-white text-sm">WhatsApp Dispatch Sent</h4>
        </div>

        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3 bg-white rounded-lg p-3 border border-blue-100">
            <CheckCircle2 className="w-5 h-5 text-blue-500 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-blue-900">
                Field team is actively handling this incident
              </p>
              <p className="text-xs text-blue-600 mt-0.5">
                {complaint.assignedDepartment || department} •{" "}
                {complaint.recommendedVehicle || vehicle}
              </p>
            </div>
          </div>

          {dispatchResult && (
            <div className="bg-white rounded-lg border border-blue-100 divide-y divide-blue-50 text-xs">
              <div className="px-4 py-2.5 flex justify-between">
                <span className="text-slate-500 font-medium">Recipient</span>
                <span className="font-mono font-semibold text-slate-800">
                  {dispatchResult.recipient}
                </span>
              </div>
              <div className="px-4 py-2.5 flex justify-between">
                <span className="text-slate-500 font-medium">Message ID</span>
                <span className="font-mono text-slate-600 truncate max-w-[160px]">
                  {dispatchResult.messageId}
                </span>
              </div>
              <div className="px-4 py-2.5 flex justify-between">
                <span className="text-slate-500 font-medium">Template</span>
                <span className="font-semibold text-slate-800">
                  {import.meta.env.VITE_WHATSAPP_TEMPLATE_NAME || "job_dispatch_v1"}
                </span>
              </div>
            </div>
          )}

          <p className="text-xs text-blue-600 text-center">
            The loop will auto-close when the field team replies "Job Done" via WhatsApp.
            You can also manually close it below.
          </p>

          {error && (
            <div className="p-3 bg-rose-50 text-rose-700 text-sm rounded-lg flex items-start gap-2 border border-rose-100">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          <button
            onClick={handleResolve}
            disabled={resolving}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {resolving ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <XCircle className="w-4 h-4" />
                Close Report Loop
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  // ── Dispatch form ───────────────────────────────────────────────────────────
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <div className="bg-slate-900 px-5 py-4 flex items-center gap-2">
        <Send className="w-4 h-4 text-emerald-400" />
        <h4 className="font-bold text-white">Dispatch via WhatsApp</h4>
      </div>

      <div className="p-5 space-y-5">
        {error && (
          <div className="p-3 bg-rose-50 text-rose-700 text-sm rounded-lg flex items-start gap-2 border border-rose-100">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>{error}</p>
          </div>
        )}

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            <Phone className="inline w-3.5 h-3.5 mr-1" />
            Field Team WhatsApp Number
          </label>
          <input
            type="tel"
            placeholder="e.g. 919876543210 (with country code, no +)"
            value={recipientPhone}
            onChange={(e) => setRecipientPhone(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-mono text-sm"
          />
          <p className="text-xs text-slate-400 mt-1">
            Include country code without "+". E.g. 91XXXXXXXXXX
          </p>
        </div>

        {/* Department */}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Assign Department
          </label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium appearance-none"
          >
            <option value="" disabled>Select department...</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>

        {/* Vehicle */}
        <div>
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Deploy Resource
          </label>
          <select
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 text-slate-900 rounded-lg px-4 py-2.5 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-medium appearance-none"
          >
            <option value="" disabled>Select vehicle/team...</option>
            {VEHICLES.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        {/* WhatsApp meta info */}
        <div className="bg-green-50 border border-green-100 rounded-lg px-4 py-3 text-xs text-green-800 space-y-1">
          <p className="font-semibold flex items-center gap-1">
            <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Template Info
          </p>
          <p>Template: <span className="font-mono font-bold">{import.meta.env.VITE_WHATSAPP_TEMPLATE_NAME || "job_dispatch_v1"}</span></p>
          <p className="text-green-600">
            The field team will receive an approved message template with incident details and a "Job Done" button to close the loop.
          </p>
        </div>

        <button
          onClick={handleDispatch}
          disabled={loading || !department || !vehicle || !recipientPhone.trim()}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-2 mt-4"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send WhatsApp Dispatch
            </>
          )}
        </button>
      </div>
    </div>
  );
}
