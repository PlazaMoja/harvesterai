import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { mockAdaptiveRecommendations } from "@/lib/placeholder-data"
import { Badge } from "@/components/ui/badge"
import { RecommendationType } from "@/lib/types"
import { Lightbulb, Droplets, SprayCan, Scissors, ArrowRightLeft, Tractor } from "lucide-react"

const recommendationIcons: Record<RecommendationType, React.ElementType> = {
  [RecommendationType.CROP_SWAP]: ArrowRightLeft,
  [RecommendationType.INTERVENTION]: Lightbulb,
  [RecommendationType.PLANTING_ADJUSTMENT]: Tractor,
  [RecommendationType.IRRIGATION_CHANGE]: Droplets,
  [RecommendationType.FERTILIZER_APPLICATION]: SprayCan,
  [RecommendationType.PEST_CONTROL]: SprayCan,
  [RecommendationType.HARVEST_TIMING]: Scissors,
};

const recommendationColors: Record<RecommendationType, string> = {
  [RecommendationType.CROP_SWAP]: "bg-secondary text-secondary-foreground",
  [RecommendationType.INTERVENTION]: "bg-accent/20 text-accent-foreground",
  [RecommendationType.PLANTING_ADJUSTMENT]: "bg-primary/20 text-primary",
  [RecommendationType.IRRIGATION_CHANGE]: "bg-blue-500/20 text-blue-600",
  [RecommendationType.FERTILIZER_APPLICATION]: "bg-orange-500/20 text-orange-600",
  [RecommendationType.PEST_CONTROL]: "bg-destructive/20 text-destructive",
  [RecommendationType.HARVEST_TIMING]: "bg-green-500/20 text-green-600",
};


export function RecentRecommendations({ farmId }: { farmId: number }) {
  const recommendations = mockAdaptiveRecommendations[farmId] || [];

  return (
    <div className="space-y-6">
      {recommendations.map((rec) => {
        const Icon = recommendationIcons[rec.recommendationType] || Lightbulb;
        const colorClass = recommendationColors[rec.recommendationType] || "bg-secondary text-secondary-foreground";
        const typeLabel = rec.recommendationType.replace(/_/g, ' ').toLowerCase();

        return (
          <div key={rec.recommendationId} className="flex items-start gap-4">
            <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${colorClass}`}>
                <Icon className="h-5 w-5" />
            </div>
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none capitalize">
                {typeLabel}
                {rec.crop && <Badge variant="secondary" className="ml-2">{rec.crop.name}</Badge>}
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
