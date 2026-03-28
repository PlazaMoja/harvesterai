'use client';
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Overview } from "@/components/dashboard/overview";
import { RecentRecommendations } from "@/components/dashboard/recent-recommendations";
import { mockFarmer, mockDashboardData, mockRiskAssessment } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Thermometer, CloudDrizzle, ShieldAlert, Bug, Loader2 } from "lucide-react";
import type { AdaptiveRecommendation } from "@/lib/types";
import { generateAdaptiveRecommendation } from "@/ai/flows/generate-adaptive-recommendation";
import { generateSeasonalPlan } from "@/ai/flows/generate-seasonal-plan";
import { Skeleton } from "@/components/ui/skeleton";

function FarmDataView({ farmId }: { farmId: number }) {
  const farm = mockFarmer.farms.find(f => f.farmId === farmId);
  const dashboardData = mockDashboardData[farmId];
  const riskData = mockRiskAssessment[farmId];

  const [recommendations, setRecommendations] = useState<AdaptiveRecommendation[]>([]);
  const [seasonalPlan, setSeasonalPlan] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);
  const [formattedProfit, setFormattedProfit] = useState<string | null>(null);
  const [formattedYield, setFormattedYield] = useState<string | null>(null);

  useEffect(() => {
    if (dashboardData) {
      setFormattedProfit(dashboardData.expectedProfitZAR?.toLocaleString('en-ZA') ?? null);
      setFormattedYield(dashboardData.predictedYieldTons?.toLocaleString('en-ZA') ?? null);
    }

    const fetchAiData = async () => {
      if (!farm || !dashboardData) return;

      setIsLoading(true);
      
      try {
        // Fetch recommendations
        const recsPromise = generateAdaptiveRecommendation({
          farmId: farm.farmId,
          farmerLanguage: 'ENGLISH',
          farmLocation: farm.location,
          currentCrops: farm.currentCrops,
          soilType: farm.soilType,
          climateAlerts: dashboardData.climateAlerts,
          pestWarnings: dashboardData.pestWarnings,
        });

        // Fetch seasonal plan
        const planPromise = generateSeasonalPlan({
          farmId: farm.farmId,
          recommendedCrops: dashboardData.recommendedCrops.map(c => c.name),
          predictedYieldTons: dashboardData.predictedYieldTons,
          expectedProfitZAR: dashboardData.expectedProfitZAR,
          climateAlerts: dashboardData.climateAlerts,
          pestWarnings: dashboardData.pestWarnings,
          marketInsights: 'Stable prices expected for Maize, slight increase for Soybeans.'
        });
        
        const [recsResult, planResult] = await Promise.all([recsPromise, planPromise]);

        setRecommendations(recsResult);
        setSeasonalPlan(planResult.seasonalPlan);

      } catch (error) {
        console.error("Failed to fetch AI data:", error);
        // Optionally, set some error state to show in the UI
      } finally {
        setIsLoading(false);
      }
    };

    fetchAiData();
  }, [farm, farmId, dashboardData]);

  if (!farm || !dashboardData || !riskData) return (
     <div className="flex items-center justify-center h-64 text-muted-foreground">
        Could not load farm data.
     </div>
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expected Profit</CardTitle>
            <span className="text-2xl text-primary">🇿🇦</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold h-8 flex items-center">
              {formattedProfit ? `R ${formattedProfit}` : <Skeleton className="h-7 w-32" />}
            </div>
            <p className="text-xs text-muted-foreground">
              Based on current yield predictions
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Predicted Yield</CardTitle>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" className="h-4 w-4 text-muted-foreground"><path d="M12 2v4M12 20v-4M20 12h-4M4 12h4M17.657 6.343l-2.828 2.829M9.172 14.828l-2.829 2.829M17.657 17.657l-2.829-2.829M9.172 9.172l-2.828-2.828"/></svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold h-8 flex items-center">
              {formattedYield ? `${formattedYield} tons` : <Skeleton className="h-7 w-24" />}
            </div>
            <p className="text-xs text-muted-foreground">
              Across all recommended crops
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Risk</CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{riskData.overallRiskLevel}</div>
            <p className="text-xs text-muted-foreground">
              Drought: {riskData.droughtProbability * 100}%, Pests: {riskData.pestProbability * 100}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Alerts</CardTitle>
            <Badge variant="destructive" className="px-2 py-0.5 text-xs">{dashboardData.climateAlerts.length + dashboardData.pestWarnings.length}</Badge>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(dashboardData.climateAlerts.length > 0 || dashboardData.pestWarnings.length > 0) ? "Climate & Pest" : "None"}</div>
            <p className="text-xs text-muted-foreground">
              Review warnings and recommendations
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Yield & Profit Overview</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <Overview farmId={farm.farmId} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Live AI Recommendations</CardTitle>
            <CardDescription>
              Top actionable insights for your farm, generated live.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : (
              <RecentRecommendations recommendations={recommendations} />
            )}
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><AlertCircle className="text-destructive"/>Alerts & Warnings</CardTitle>
            <CardDescription>Immediate items requiring your attention.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {dashboardData.climateAlerts.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><Thermometer className="text-red-500" />Climate Alerts</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {dashboardData.climateAlerts.map((alert, i) => <li key={i} className="flex items-start gap-2"><CloudDrizzle className="w-4 h-4 mt-0.5 shrink-0"/><span>{alert}</span></li>)}
                </ul>
              </div>
            )}
            {dashboardData.pestWarnings.length > 0 && (
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><Bug className="text-amber-600"/>Pest & Disease Warnings</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {dashboardData.pestWarnings.map((warning, i) => <li key={i} className="flex items-start gap-2"><ShieldAlert className="w-4 h-4 mt-0.5 shrink-0"/><span>{warning}</span></li>)}
                </ul>
              </div>
            )}
            {dashboardData.climateAlerts.length === 0 && dashboardData.pestWarnings.length === 0 && (
              <p className="text-sm text-muted-foreground">No active alerts at the moment.</p>
            )}
          </CardContent>
        </Card>
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle className="font-headline">Live Seasonal Plan</CardTitle>
            <CardDescription>A summary of your operational strategy, generated live.</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
               <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-4/6" />
               </div>
            ) : (
              <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">
                {seasonalPlan}
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-headline">
            Welcome back, {mockFarmer.name.split(' ')[0]}!
          </h2>
          <p className="text-muted-foreground">
            Here's an overview of your farms for the current season.
          </p>
        </div>
      </div>
      <Tabs defaultValue={mockFarmer.farms[0].farmId.toString()} className="space-y-4">
        <TabsList>
          {mockFarmer.farms.map((farm) => (
            <TabsTrigger key={farm.farmId} value={farm.farmId.toString()}>
              {farm.location.split(',')[0]} Farm
            </TabsTrigger>
          ))}
        </TabsList>
        {mockFarmer.farms.map((farm) => (
            <TabsContent key={farm.farmId} value={farm.farmId.toString()} className="space-y-4">
              <FarmDataView farmId={farm.farmId} />
            </TabsContent>
          ))}
      </Tabs>
    </div>
  );
}
