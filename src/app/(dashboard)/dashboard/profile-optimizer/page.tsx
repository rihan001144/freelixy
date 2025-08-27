import { ProfileOptimizerForm } from "./profile-optimizer-form";

export default function ProfileOptimizerPage() {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">AI Profile Optimizer</h1>
          <p className="text-muted-foreground mt-2">
            Paste your current profile bio to get an SEO-optimized version with suggestions.
          </p>
        </div>
        <ProfileOptimizerForm />
      </div>
    );
  }
  