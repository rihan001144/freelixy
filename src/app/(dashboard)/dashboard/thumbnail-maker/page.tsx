import { ThumbnailMakerForm } from "./thumbnail-maker-form";

export default function ThumbnailMakerPage() {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold tracking-tight">AI Thumbnail Maker</h1>
          <p className="text-muted-foreground mt-2">
            Describe your ideal thumbnail and let AI create it for you.
          </p>
        </div>
        <ThumbnailMakerForm />
      </div>
    );
  }
  