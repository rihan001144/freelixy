import { ThumbnailSuggestionForm } from "./thumbnail-suggestion-form";

export default function ThumbnailSuggestionPage() {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">AI Thumbnail Suggestion</h1>
          <p className="text-muted-foreground mt-2">
            Enter your gig title to get creative ideas for your thumbnail's text, font, and layout.
          </p>
        </div>
        <ThumbnailSuggestionForm />
      </div>
    );
  }
  