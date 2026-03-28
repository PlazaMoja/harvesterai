import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { mockFarmer } from "@/lib/placeholder-data";
import { User, MapPin, Phone } from "lucide-react";
import Image from "next/image";

export default function FarmersPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Farmer Profile
        </h2>
        <p className="text-muted-foreground">
          Your registered farmer and farm details.
        </p>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://picsum.photos/seed/farmer1/200/200" alt={mockFarmer.name} data-ai-hint="farmer portrait" />
            <AvatarFallback>{mockFarmer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="font-headline text-2xl">{mockFarmer.name}</CardTitle>
            <CardDescription className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {mockFarmer.location}
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{mockFarmer.contactNumber}</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-2 font-headline">Registered Farms</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {mockFarmer.farms.map((farm) => (
                <Card key={farm.farmId}>
                   <Image src={farm.images?.[0] || "https://picsum.photos/seed/farm-generic/600/400"} alt={`Image of ${farm.location}`} width={600} height={400} className="rounded-t-lg object-cover aspect-video" data-ai-hint="farm landscape" />
                  <CardHeader>
                    <CardTitle className="text-xl">{farm.location.split(',')[0]} Farm</CardTitle>
                    <CardDescription>{farm.location}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li><strong>Size:</strong> {farm.sizeInHectares} Hectares</li>
                      <li><strong>Soil:</strong> {farm.soilType}</li>
                      <li><strong>Irrigation:</strong> {farm.irrigationMethod}</li>
                      <li><strong>Current Crops:</strong> {farm.currentCrops?.join(', ')}</li>
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
