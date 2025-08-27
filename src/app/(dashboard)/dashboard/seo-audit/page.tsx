import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart } from "lucide-react";

export default function SeoAuditPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-2 text-center">
        <BarChart className="h-16 w-16 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">
          SEO Audit Tool Coming Soon
        </h3>
        <p className="text-sm text-muted-foreground">
          This feature is currently under development. Check back later!
        </p>
      </div>
    </div>
  );
}
