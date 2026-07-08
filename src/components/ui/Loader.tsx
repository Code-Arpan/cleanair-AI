import { Loader2 } from "lucide-react";

export function Loader({ className }: { className?: string }) {
  return <Loader2 className={`animate-spin text-emerald-600 ${className}`} />;
}

export function PageLoader() {
  return (
    <div className="flex h-[50vh] w-full items-center justify-center">
      <Loader className="h-10 w-10" />
    </div>
  );
}
