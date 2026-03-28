import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { mockCrops } from "@/lib/placeholder-data";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Clock, BarChart } from "lucide-react";

export default function CropsPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Crop Catalog
        </h2>
        <p className="text-muted-foreground">
          Browse a catalog of crops with their details.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {mockCrops.map((crop) => (
          <Card key={crop.cropId} className="overflow-hidden">
            <Image src={crop.image || "https://picsum.photos/seed/crop-generic/600/400"} alt={`Image of ${crop.name}`} width={600} height={400} className="w-full object-cover aspect-video" data-ai-hint={`${crop.name.toLowerCase()} crop`} />
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{crop.name}</CardTitle>
              {crop.category && <Badge variant="secondary" className="w-fit mt-1">{crop.category}</Badge>}
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <BarChart className="h-4 w-4" />
                <span>Typical Yield: <strong>{crop.typicalYieldPerHectare} tons/ha</strong></span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>Growth Duration: <strong>{crop.growthDurationDays} days</strong></span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
