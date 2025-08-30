import { SeoAuditForm } from "./seo-audit-form";

export default function SeoAuditPage() {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">AI SEO Audit Tool</h1>
          <p className="text-muted-foreground mt-2">
            Analyze your existing gig for SEO strength and get actionable insights.
          </p>
        </div>
        <SeoAuditForm />
      </div>
    );
  }
  