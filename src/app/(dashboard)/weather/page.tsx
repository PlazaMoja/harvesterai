import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { mockProvincialWeather } from "@/lib/placeholder-data";
import { Thermometer, CloudRain, Droplets, Wind, AlertTriangle } from "lucide-react";
import { format } from 'date-fns';

export default function WeatherPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Weather by Province
        </h2>
        <p className="text-muted-foreground">
          Live weather conditions across key agricultural provinces.
        </p>
      </div>

      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Demo Data</AlertTitle>
        <AlertDescription>
          Failed to load live weather. Showing demo data.
        </AlertDescription>
      </Alert>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {mockProvincialWeather.map((weather) => (
          <Card key={weather.province}>
            <CardHeader>
              <CardTitle>{weather.province}</CardTitle>
              <CardDescription>
                Updated: {format(new Date(weather.updatedAt), "PPP")}
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Thermometer className="h-4 w-4" />
                  <span>Temperature</span>
                </div>
                <span className="font-semibold">{weather.temperature}°C</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <CloudRain className="h-4 w-4" />
                  <span>Rainfall</span>
                </div>
                <span className="font-semibold">{weather.rainfall} mm</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Droplets className="h-4 w-4" />
                  <span>Humidity</span>
                </div>
                <span className="font-semibold">{weather.humidity}%</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Wind className="h-4 w-4" />
                  <span>Wind</span>
                </div>
                <span className="font-semibold">{weather.wind} km/h</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
