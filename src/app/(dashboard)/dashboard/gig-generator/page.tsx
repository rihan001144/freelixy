import { GigGeneratorForm } from './gig-generator-form';

export default function GigGeneratorPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold tracking-tight">AI Gig Generator</h1>
        <p className="text-muted-foreground mt-2">
          Fill in the details below to generate a complete, SEO-optimized freelance gig.
        </p>
      </div>
      <GigGeneratorForm />
    </div>
  );
}
