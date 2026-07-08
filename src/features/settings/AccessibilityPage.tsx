import { Card, CardHeader, CardTitle, CardContent } from "@/src/components/ui/Card";

export function AccessibilityPage() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900">Accessibility Statement</h1>
      <Card>
        <CardHeader>
          <CardTitle>Our Commitment</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>CleanAir AI is committed to ensuring digital accessibility for all users.</p>
          <p>Accessibility settings placeholder for Milestone 1.</p>
        </CardContent>
      </Card>
    </div>
  );
}
