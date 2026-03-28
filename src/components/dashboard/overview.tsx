"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts"
import { mockYieldPredictions } from "@/lib/placeholder-data"

export function Overview({ farmId }: { farmId: number }) {
  const data = mockYieldPredictions[farmId] || [];

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  const processedData = data.reduce((acc, item) => {
    const date = new Date(item.generatedAt);
    const month = monthNames[date.getMonth()];
    
    let monthEntry = acc.find(d => d.name === month);
    if (!monthEntry) {
      monthEntry = { name: month, yield: 0, profit: 0 };
      acc.push(monthEntry);
    }
    
    monthEntry.yield += item.expectedYieldTons;
    monthEntry.profit += item.expectedProfitZAR || 0;
    
    return acc;
  }, [] as {name: string, yield: number, profit: number}[]).sort((a,b) => monthNames.indexOf(a.name) - monthNames.indexOf(b.name));

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={processedData}>
         <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
        <XAxis
          dataKey="name"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          yAxisId="left"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value} tons`}
        />
        <YAxis
          yAxisId="right"
          orientation="right"
          stroke="hsl(var(--muted-foreground))"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `R ${value/1000}k`}
        />
        <Tooltip
            contentStyle={{
                background: "hsl(var(--background))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
            }}
            labelStyle={{ color: "hsl(var(--foreground))" }}
        />
        <Legend wrapperStyle={{fontSize: "12px"}}/>
        <Bar yAxisId="left" dataKey="yield" fill="hsl(var(--chart-1))" name="Yield (Tons)" radius={[4, 4, 0, 0]} />
        <Bar yAxisId="right" dataKey="profit" fill="hsl(var(--chart-2))" name="Profit (ZAR)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  )
}
