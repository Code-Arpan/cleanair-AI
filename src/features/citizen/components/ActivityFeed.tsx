import { Bell, CheckCircle, Leaf } from "lucide-react";

interface ActivityItem {
  id: string;
  text: string;
  time: string;
  icon: string;
}

interface ActivityFeedProps {
  feed: ActivityItem[];
}

export function ActivityFeed({ feed }: ActivityFeedProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case "check": return <CheckCircle className="w-4 h-4 text-emerald-600" />;
      case "leaf": return <Leaf className="w-4 h-4 text-blue-600" />;
      default: return <Bell className="w-4 h-4 text-amber-600" />;
    }
  };

  const getBg = (type: string) => {
    switch (type) {
      case "check": return "bg-emerald-100";
      case "leaf": return "bg-blue-100";
      default: return "bg-amber-100";
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm h-full">
      <h3 className="font-bold text-slate-900 mb-4">Activity Feed</h3>
      <div className="space-y-4">
        {feed.map((item, index) => (
          <div key={item.id} className="relative flex gap-4">
            {index !== feed.length - 1 && (
              <div className="absolute left-4 top-8 bottom-[-16px] w-0.5 bg-slate-100" />
            )}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10 ${getBg(item.icon)}`}>
              {getIcon(item.icon)}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-800 leading-snug mb-1">{item.text}</p>
              <p className="text-xs font-semibold text-slate-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
