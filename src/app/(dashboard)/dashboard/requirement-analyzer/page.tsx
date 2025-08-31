import { RequirementAnalyzerForm } from "./requirement-analyzer-form";

export default function RequirementAnalyzerPage() {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">AI Requirement Analyzer</h1>
          <p className="text-muted-foreground mt-2">
            Paste in a client's job post to get a detailed breakdown and actionable insights.
          </p>
        </div>
        <RequirementAnalyzerForm />
      </div>
    );
  }
  