import { Card, CardHeader, CardTitle, CardContent } from "@/src/components/ui/Card";

export function ReportPage() {
  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900">Report an Incident</h1>
      <Card>
        <CardHeader>
          <CardTitle>New Report</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Form placeholder for Milestone 1.</p>
        </CardContent>
      </Card>
    </div>
  );
}
