import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { RecommendationType, type AdaptiveRecommendation } from "@/lib/types"
import { Lightbulb, Droplets, SprayCan, Scissors, ArrowRightLeft, Tractor, Siren } from "lucide-react"

const recommendationIcons: Record<RecommendationType, React.ElementType> = {
  [RecommendationType.CROP_SWAP]: ArrowRightLeft,
  [RecommendationType.INTERVENTION]: Lightbulb,
  [RecommendationType.PLANTING_ADJUSTMENT]: Tractor,
  [RecommendationType.IRRIGATION_CHANGE]: Droplets,
  [RecommendationType.FERTILIZER_APPLICATION]: SprayCan,
  [RecommendationType.PEST_CONTROL]: Siren,
  [RecommendationType.HARVEST_TIMING]: Scissors,
};

const recommendationColors: Record<RecommendationType, string> = {
  [RecommendationType.CROP_SWAP]: "bg-chart-5/20 text-chart-5",
  [RecommendationType.INTERVENTION]: "bg-accent/20 text-accent-foreground",
  [RecommendationType.PLANTING_ADJUSTMENT]: "bg-primary/20 text-primary",
  [RecommendationType.IRRIGATION_CHANGE]: "bg-chart-3/20 text-chart-3",
  [RecommendationType.FERTILIZER_APPLICATION]: "bg-orange-500/20 text-orange-600",
  [RecommendationType.PEST_CONTROL]: "bg-destructive/20 text-destructive",
  [RecommendationType.HARVEST_TIMING]: "bg-green-500/20 text-green-600",
};


export function RecentRecommendations({ recommendations }: { recommendations: AdaptiveRecommendation[] }) {

  if (recommendations.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-center text-sm text-muted-foreground">
        No recommendations available at the moment.
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {recommendations.map((rec, index) => {
        const Icon = recommendationIcons[rec.recommendationType] || Lightbulb;
        const colorClass = recommendationColors[rec.recommendationType] || "bg-secondary text-secondary-foreground";
        const typeLabel = rec.recommendationType.replace(/_/g, ' ').toLowerCase();

        return (
          <div key={rec.recommendationId || index} className="flex items-start gap-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${colorClass}`}>
                <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none capitalize">
                {typeLabel}
                {rec.cropName && <Badge variant="secondary" className="ml-2">{rec.cropName}</Badge>}
              </p>
              <p className="text-sm text-muted-foreground">
                {rec.reason}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
