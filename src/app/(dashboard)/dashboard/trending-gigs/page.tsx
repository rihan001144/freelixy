import { TrendingGigsForm } from "./trending-gigs-form";

export default function TrendingGigsPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">
          Trending Gigs Finder
        </h1>
        <p className="text-muted-foreground mt-2">
          Discover the most in-demand gigs in your field.
        </p>
      </div>
      <TrendingGigsForm />
    </div>
  );
}
