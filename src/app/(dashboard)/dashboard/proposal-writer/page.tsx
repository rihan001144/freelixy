import { ProposalWriterForm } from "./proposal-writer-form";

export default function ProposalWriterPage() {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">AI Proposal Writer</h1>
          <p className="text-muted-foreground mt-2">
            Generate a personalized and client-focused proposal in seconds.
          </p>
        </div>
        <ProposalWriterForm />
      </div>
    );
  }
  