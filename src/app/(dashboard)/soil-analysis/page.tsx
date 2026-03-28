import { SoilAnalyzer } from "@/components/dashboard/soil-analyzer";

export default function SoilAnalysisPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          AI Soil Analysis
        </h2>
        <p className="text-muted-foreground">
          Get instant insights into your soil's health and potential by taking a photo.
        </p>
      </div>
      <SoilAnalyzer />
    </div>
  );
}
