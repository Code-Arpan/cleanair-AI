import React from "react";
import { UserNotifications } from "@/src/types/user";

export function NotificationStep({
  notificationsEnabled,
  setNotificationsEnabled,
}: {
  notificationsEnabled: UserNotifications;
  setNotificationsEnabled: React.Dispatch<React.SetStateAction<UserNotifications>>;
}) {
  const toggle = (key: keyof UserNotifications) => {
    setNotificationsEnabled((p) => ({ ...p, [key]: !p[key] }));
  };

  const options = [
    { key: "pushNotifications", title: "Push Notifications", desc: "Receive immediate updates in your browser" },
    { key: "environmentalAlerts", title: "Environmental Alerts", desc: "Get notified about severe AQI or weather conditions" },
    { key: "reportUpdates", title: "Report Updates", desc: "Updates on the status of incidents you reported" },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm text-blue-800 mb-6">
        We'll only notify you about important municipal updates and incidents in your ward.
      </div>
      
      <div className="space-y-3">
        {options.map(({ key, title, desc }) => (
          <label
            key={key}
            className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
              notificationsEnabled[key as keyof UserNotifications]
                ? "border-emerald-600 bg-emerald-50"
                : "border-slate-200 hover:border-slate-300"
            }`}
          >
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              checked={!!notificationsEnabled[key as keyof UserNotifications]}
              onChange={() => toggle(key as keyof UserNotifications)}
            />
            <div>
              <h4 className={`font-medium ${notificationsEnabled[key as keyof UserNotifications] ? "text-emerald-900" : "text-slate-900"}`}>
                {title}
              </h4>
              <p className="text-sm text-slate-500">{desc}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}
