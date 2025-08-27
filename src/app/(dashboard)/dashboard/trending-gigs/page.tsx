import { TrendingUp } from "lucide-react";

export default function TrendingGigsPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-2 text-center">
        <TrendingUp className="h-16 w-16 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">
          Trending Gigs Finder Coming Soon
        </h3>
        <p className="text-sm text-muted-foreground">
          This feature is currently under development. Check back later!
        </p>
      </div>
    </div>
  );
}
