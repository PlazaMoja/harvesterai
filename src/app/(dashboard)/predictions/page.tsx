'use client'
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Overview } from "@/components/dashboard/overview";
import { mockFarmer, mockRiskAssessment } from "@/lib/placeholder-data";
import { AlertCircle, TrendingUp, ShieldAlert, BarChart, Bug, Wind } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function PredictionsPage() {
  const [activeTab, setActiveTab] = useState(mockFarmer.farms[0].farmId.toString());

  return (
    <div className="flex-1 space-y-4">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight font-headline">
          Predictions & Assessments
        </h2>
        <p className="text-muted-foreground">
          AI-driven forecasts and risk analysis for your farms.
        </p>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          {mockFarmer.farms.map((farm) => (
            <TabsTrigger key={farm.farmId} value={farm.farmId.toString()}>
              {farm.location.split(',')[0]} Farm
            </TabsTrigger>
          ))}
        </TabsList>
        {mockFarmer.farms.map((farm) => {
          const riskData = mockRiskAssessment[farm.farmId];

          if (!riskData) return null;

          return (
            <TabsContent key={farm.farmId} value={farm.farmId.toString()} className="space-y-4">
               <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><TrendingUp />Yield Predictions</CardTitle>
                     <CardDescription>Monthly yield and profit forecasts.</CardDescription>
                  </CardHeader>
                  <CardContent className="pl-2">
                    <Overview farmId={farm.farmId} />
                  </CardContent>
                </Card>
                 <Card>
                  <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><ShieldAlert />Risk Assessment</CardTitle>
                    <CardDescription>Probabilistic risk levels for the season.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6 pt-6">
                    <div>
                      <div className="flex justify-between mb-1">
                        <h4 className="font-semibold text-sm flex items-center gap-2"><Wind className="text-chart-3" />Drought Probability</h4>
                        <span className="text-sm font-bold text-chart-3">{riskData.droughtProbability * 100}%</span>
                      </div>
                      <Progress value={riskData.droughtProbability * 100} className="h-2 [&>div]:bg-chart-3" />
                    </div>
                     <div>
                      <div className="flex justify-between mb-1">
                        <h4 className="font-semibold text-sm flex items-center gap-2"><Bug className="text-destructive" />Pest Probability</h4>
                        <span className="text-sm font-bold text-destructive">{riskData.pestProbability * 100}%</span>
                      </div>
                      <Progress value={riskData.pestProbability * 100} className="h-2 [&>div]:bg-destructive" />
                    </div>
                     <div>
                      <div className="flex justify-between mb-1">
                        <h4 className="font-semibold text-sm flex items-center gap-2"><BarChart className="text-chart-2" />Market Volatility</h4>
                        <span className="text-sm font-bold text-chart-2">{riskData.marketVolatilityProbability * 100}%</span>
                      </div>
                      <Progress value={riskData.marketVolatilityProbability * 100} className="h-2 [&>div]:bg-chart-2" />
                    </div>
                     <div className="border-t pt-4 mt-4 flex items-center justify-between">
                         <h4 className="font-semibold flex items-center gap-2"><AlertCircle />Overall Risk Level</h4>
                         <span className="font-bold text-lg text-primary">{riskData.overallRiskLevel}</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
}
