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
import { Thermometer, CloudRain, Wind, Sun, Cloud, CloudSun, Sunset, Sunrise, Waves } from "lucide-react";
import { format } from 'date-fns';
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const weatherIcons: Record<DailyForecast['condition'], React.ElementType> = {
  'Sunny': Sun,
  'Partly Cloudy': CloudSun,
  'Cloudy': Cloud,
  'Rainy': CloudRain,
};

const getUVIndexClass = (uvIndex?: number): string => {
  if (uvIndex === undefined) return 'bg-gray-400';
  if (uvIndex <= 2) return 'bg-green-500';
  if (uvIndex <= 5) return 'bg-yellow-500';
  if (uvIndex <= 7) return 'bg-orange-500';
  if (uvIndex <= 10) return 'bg-red-500';
  return 'bg-purple-600';
};

export default function WeatherPage() {
  const todayDate = new Date('2026-03-29T00:00:00Z');

  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Provincial Weather Hub
        </h2>
        <p className="text-muted-foreground">
          7-day weather forecasts across all of South Africa's key agricultural provinces.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {mockProvincialWeather.map((provinceWeather) => (
          <Card key={provinceWeather.province} className="flex flex-col">
            <CardHeader>
              <CardTitle>{provinceWeather.province}</CardTitle>
              <CardDescription>
                Last updated: {format(new Date(provinceWeather.updatedAt), "PPPp")}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col gap-y-3">
              {provinceWeather.forecast.map((day) => {
                  const Icon = weatherIcons[day.condition];
                  const dayDate = new Date(day.date);
                  dayDate.setUTCHours(0, 0, 0, 0); 
                  const isToday = dayDate.getTime() === todayDate.getTime();

                  return (
                    <div key={day.date} className={cn(
                        "flex flex-col gap-2 rounded-lg p-3 -m-1 transition-colors",
                        isToday ? "bg-secondary shadow-inner" : "hover:bg-secondary/50"
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 font-semibold">
                          <Icon className="h-7 w-7 text-primary" />
                          <span className="w-24 text-base">{isToday ? 'Today' : format(dayDate, "EEEE")}</span>
                        </div>
                         <div className="flex items-center gap-2 font-semibold text-lg">
                           <Thermometer className="h-5 w-5 text-muted-foreground" />
                           <span>{day.temperature}°C</span>
                         </div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-2 text-sm pl-10">
                        <div className="flex items-center gap-1.5 text-muted-foreground" title="Feels Like">
                            <Waves className="h-4 w-4 text-orange-400" />
                            <span>{day.feelsLike}°C</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground" title="Rainfall">
                           <CloudRain className="h-4 w-4 text-blue-400" />
                           <span>{day.rainfall} mm</span>
                         </div>
                         <div className="flex items-center gap-1.5 text-muted-foreground" title="Wind Speed">
                           <Wind className="h-4 w-4 text-gray-400" />
                           <span>{day.wind} km/h</span>
                         </div>
                         <div className="flex items-center gap-1.5 text-muted-foreground" title="UV Index">
                            <span className={cn("w-3 h-3 rounded-full", getUVIndexClass(day.uvIndex))}></span>
                           <span>UV: {day.uvIndex}</span>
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
