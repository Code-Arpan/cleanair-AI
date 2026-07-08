import { AlertCircle, Info } from "lucide-react";

interface Alert {
  id: string;
  type: string;
  message: string;
  time: string;
}

interface LiveAlertsProps {
  alerts: Alert[];
}

export function LiveAlerts({ alerts }: LiveAlertsProps) {
  if (!alerts || alerts.length === 0) return null;

  return (
    <div className="space-y-3">
      {alerts.map((alert) => {
        const isDanger = alert.type === "danger";
        const isWarning = alert.type === "warning";
        
        let containerClasses = "bg-blue-50 border-blue-100 text-blue-900";
        let iconClasses = "text-blue-600";
        let Icon = Info;
        
        if (isDanger) {
          containerClasses = "bg-rose-50 border-rose-100 text-rose-900";
          iconClasses = "text-rose-600";
          Icon = AlertCircle;
        } else if (isWarning) {
          containerClasses = "bg-amber-50 border-amber-100 text-amber-900";
          iconClasses = "text-amber-600";
          Icon = AlertCircle;
        }
        
        return (
          <div key={alert.id} className={`flex items-start gap-3 p-4 rounded-2xl border ${containerClasses}`}>
            <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconClasses}`} />
            <div className="flex-1">
              <p className="text-sm font-medium leading-relaxed">{alert.message}</p>
              <span className="text-xs font-semibold opacity-60 mt-1 inline-block">{alert.time}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
