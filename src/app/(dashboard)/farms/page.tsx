import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { mockFarmer } from "@/lib/placeholder-data";
import Image from "next/image";
import { MapPin, Droplets, Ruler, Layers, Crop as CropIcon } from "lucide-react";

export default function FarmsPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Your Farms
        </h2>
        <p className="text-muted-foreground">
          An overview of your agricultural properties.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {mockFarmer.farms.map((farm) => (
          <Card key={farm.farmId} className="overflow-hidden">
             <Image src={farm.images?.[0] || "https://picsum.photos/seed/farm-generic/600/400"} alt={`Image of ${farm.location}`} width={1200} height={800} className="w-full object-cover aspect-[16/9]" data-ai-hint="farm landscape" />
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{farm.location.split(',')[0]} Farm</CardTitle>
              <CardDescription className="flex items-center gap-2 pt-1">
                <MapPin className="h-4 w-4" /> {farm.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <h4 className="font-semibold mb-2">Farm Details:</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2">
                  <CropIcon className="h-4 w-4 mt-1 text-primary shrink-0" />
                  <div>
                    <p className="text-muted-foreground">Crops</p>
                    <p className="font-medium">{farm.currentCrops?.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                   <Ruler className="h-4 w-4 mt-1 text-primary shrink-0" />
                  <div>
                    <p className="text-muted-foreground">Size</p>
                    <p className="font-medium">{farm.sizeInHectares} ha</p>
                  </div>
                </div>
                 <div className="flex items-start gap-2">
                  <Droplets className="h-4 w-4 mt-1 text-primary shrink-0" />
                  <div>
                    <p className="text-muted-foreground">Irrigation</p>
                    <p className="font-medium">{farm.irrigationMethod}</p>
                  </div>
                </div>
                 <div className="flex items-start gap-2">
                   <Layers className="h-4 w-4 mt-1 text-primary shrink-0" />
                  <div>
                    <p className="text-muted-foreground">Soil Type</p>
                    <p className="font-medium">{farm.soilType}</p>
                  </div>
                </div>
              </div>
               <h4 className="font-semibold mt-4 mb-2">Financial Goals:</h4>
               <p className="text-sm text-muted-foreground">{farm.financialGoals}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
