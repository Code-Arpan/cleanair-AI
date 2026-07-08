import { useDashboard } from "./hooks/useDashboard";
import { WelcomeCard } from "./components/WelcomeCard";
import { QuickStats } from "./components/QuickStats";
import { LiveAlerts } from "./components/LiveAlerts";
import { NearbyReports } from "./components/NearbyReports";
import { QuickActions } from "./components/QuickActions";
import { PollutionSummary } from "./components/PollutionSummary";
import { HealthAdvisoryCard } from "./components/HealthAdvisoryCard";
import { ActivityFeed } from "./components/ActivityFeed";
import { MyReportsPreview } from "./components/MyReportsPreview";
import { AlertCircle, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export function CitizenDashboard() {
  const { data, loading, error } = useDashboard();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-6 bg-rose-50 border border-rose-100 rounded-3xl text-rose-900 flex items-center gap-3">
        <AlertCircle className="w-6 h-6 text-rose-600" />
        <div>
          <h3 className="font-bold">Error loading dashboard</h3>
          <p className="text-sm">Please try refreshing the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto relative pb-20 lg:pb-0">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <WelcomeCard location={data.user.location} />
          <QuickStats stats={data.stats} />
          <LiveAlerts alerts={data.alerts} />
          <QuickActions />
          <NearbyReports reports={data.nearbyReports} />
        </div>
        
        <div className="space-y-6">
          <HealthAdvisoryCard />
          <PollutionSummary />
          <MyReportsPreview reports={data.myReports} />
          <ActivityFeed feed={data.activityFeed} />
        </div>
      </div>
    </div>
  );
}
