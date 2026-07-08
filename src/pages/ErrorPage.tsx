import { useRouteError } from "react-router-dom";
import { Button } from "@/src/components/ui/Button";

export function ErrorPage() {
  const error = useRouteError() as any;

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Something went wrong</h2>
      <p className="text-gray-500 mb-8 max-w-md mx-auto">
        {error?.message || "An unexpected error occurred."}
      </p>
      <Button onClick={() => window.location.href = "/"} size="lg">
        Return to Home
      </Button>
    </div>
  );
}
