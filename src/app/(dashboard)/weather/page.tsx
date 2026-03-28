'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { mockProvincialWeather } from "@/lib/placeholder-data";
import type { DailyForecast } from "@/lib/types";
import { Thermometer, CloudRain, Wind, Sun, Cloud, CloudSun } from "lucide-react";
import { format } from 'date-fns';
import { cn } from "@/lib/utils";

const weatherIcons: Record<DailyForecast['condition'], React.ElementType> = {
  'Sunny': Sun,
  'Partly Cloudy': CloudSun,
  'Cloudy': Cloud,
  'Rainy': CloudRain,
};

export default function WeatherPage() {
  // A fixed date for "today" to ensure the mock data is consistent
  const todayDate = new Date('2026-03-29T00:00:00Z');

  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Weather Forecast
        </h2>
        <p className="text-muted-foreground">
          7-day weather forecast across key agricultural provinces.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-1 xl:grid-cols-2">
        {mockProvincialWeather.map((provinceWeather) => (
          <Card key={provinceWeather.province}>
            <CardHeader>
              <CardTitle>{provinceWeather.province}</CardTitle>
              <CardDescription>
                7-Day Forecast | Last updated: {format(new Date(provinceWeather.updatedAt), "PPP")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {provinceWeather.forecast.map((day) => {
                  const Icon = weatherIcons[day.condition];
                  const dayDate = new Date(day.date);
                  // Set to UTC midnight to avoid timezone issues in comparison
                  dayDate.setUTCHours(0, 0, 0, 0); 
                  const isToday = dayDate.getTime() === todayDate.getTime();

                  return (
                    <div key={day.date} className={cn(
                        "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-x-4 gap-y-2 rounded-md p-2 -mx-2",
                        isToday && "bg-secondary"
                      )}
                    >
                        <div className="flex items-center gap-3 font-semibold">
                            <Icon className="h-6 w-6 text-muted-foreground" />
                            <span className="w-24">{isToday ? 'Today' : format(dayDate, "EEEE")}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-x-4 text-sm w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-none">
                            <div className="flex items-center gap-1.5 font-semibold pt-2 sm:pt-0">
                               <Thermometer className="h-4 w-4 text-primary" />
                               <span>{day.temperature}°C</span>
                             </div>
                            <div className="flex items-center gap-1.5 text-muted-foreground pt-2 sm:pt-0">
                               <CloudRain className="h-4 w-4" />
                               <span>{day.rainfall} mm</span>
                             </div>
                             <div className="flex items-center gap-1.5 text-muted-foreground pt-2 sm:pt-0">
                               <Wind className="h-4 w-4" />
                               <span>{day.wind} km/h</span>
                             </div>
                        </div>
                    </div>
                  )
              })}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
