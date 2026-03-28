'use client'
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockFarmer, mockSoilData, mockProvincialWeather } from "@/lib/placeholder-data";
import { format } from "date-fns";
import { Thermometer, CloudRain, Droplets, Wind, Beaker, FileText } from "lucide-react";
import { ResponsiveContainer, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, Line } from "recharts";

export default function DataPortalPage() {
  const [activeFarmTab, setActiveFarmTab] = useState(mockFarmer.farms[0].farmId.toString());

  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Data Portal
        </h2>
        <p className="text-muted-foreground">
          Access historical soil and weather data for your farms.
        </p>
      </div>

       <Tabs defaultValue="soil">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="soil"><Beaker className="w-4 h-4 mr-2"/>Soil Data History</TabsTrigger>
          <TabsTrigger value="weather"><Thermometer className="w-4 h-4 mr-2"/>Weather History</TabsTrigger>
        </TabsList>
        <TabsContent value="soil">
          <Card>
            <CardHeader>
              <CardTitle>Historical Soil Analysis</CardTitle>
              <CardDescription>
                Review past soil data records for your farms.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Farm</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>pH</TableHead>
                      <TableHead>Nitrogen</TableHead>
                      <TableHead>Phosphorus</TableHead>
                      <TableHead>Potassium</TableHead>
                      <TableHead>Fertility</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                  {Object.values(mockSoilData).flat().map((record) => (
                    <TableRow key={record.soilDataId}>
                        <TableCell className="font-medium">{record.farm.location.split(',')[0]}</TableCell>
                        <TableCell>{format(new Date(record.fetchedAt), "PPP")}</TableCell>
                        <TableCell>{record.source}</TableCell>
                        <TableCell>{record.pH}</TableCell>
                        <TableCell>{record.nitrogenLevel} ppm</TableCell>
                        <TableCell>{record.phosphorusLevel} ppm</TableCell>
                        <TableCell>{record.potassiumLevel} ppm</TableCell>
                        <TableCell><span className="font-semibold">{record.fertilityLevel}</span></TableCell>
                    </TableRow>
                  ))}
                  </TableBody>
                </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="weather">
          <Card>
             <CardHeader>
                <CardTitle>Historical Weather Data</CardTitle>
                <CardDescription>
                    Visualizing weather trends from sample data across provinces.
                </CardDescription>
             </CardHeader>
             <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={mockProvincialWeather} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="province" />
                        <YAxis />
                        <Tooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))" }} />
                        <Legend />
                        <Line type="monotone" dataKey="temperature" name="Temp (°C)" stroke="hsl(var(--chart-2))" />
                        <Line type="monotone" dataKey="rainfall" name="Rainfall (mm)" stroke="hsl(var(--chart-3))" />
                        <Line type="monotone" dataKey="humidity" name="Humidity (%)" stroke="hsl(var(--chart-1))" />
                    </LineChart>
                </ResponsiveContainer>
             </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
