"use client";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { AllVitalsData, HeartRateData } from "@/types/types";
import { Loader2, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

export default function AllVitalsWeeklyChart() {
  const [isFetchingVT, setIsFetchingVT] = useState(true);
  const [allVitalsData, setAllVitalsData] = useState<AllVitalsData[]>([]);
  const [allVitalsNoData, setAllVitalsNoData] = useState<boolean>(false);

  // get all vitals trend
  const getAllVitalsTrend = async () => {
    setIsFetchingVT(true);
    const response = await fetch("/api/getAllVitalsTrend", {
      method: "GET",
    });

    const data: {
      status: string;
      message: string;
      data: AllVitalsData[];
      //   trend: TrendType;
    } = await response.json();

    if (data.status === "not enough data") {
      setAllVitalsData([]);
      setAllVitalsNoData(true);
      // setTrend("neutral");
      setIsFetchingVT(false);
      return;
    }
    setAllVitalsData(data.data);
    setAllVitalsNoData(false);
    //   setTrend(data.trend);
    setIsFetchingVT(false);
  };

  useEffect(() => {
    getAllVitalsTrend();
  }, []);
  const chartConfig = {
    heartRate: {
      label: "HearRate",
      color: "var(--color-desktop)",
    },
    temp: {
      label: "Temperature",
      color: "var(--color-desktop)",
    },
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Overview</CardTitle>
        <CardDescription>
          A summary of your health metrics for the past week
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isFetchingVT ? (
          <div className="flex h-[300px] w-full items-center justify-center">
            <Loader2 className="text-primary h-8 w-8 animate-spin" />
          </div>
        ) : allVitalsNoData ? (
          <div className="flex h-[300px] w-full items-center justify-center">
            <p>No enough data for the graph</p>
          </div>
        ) : (
          <div className="w-full md:h-[500px]">
            <ChartContainer className="h-full w-full" config={chartConfig}>
              <LineChart
                accessibilityLayer
                data={allVitalsData}
                margin={{ top: 10, right: 20, bottom: 30, left: 10 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="day"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={6}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis
                  yAxisId="left"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[40, 140]}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[20, 40]}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="natural"
                  dataKey="heartRate"
                  stroke="var(--color-chart-1)"
                  strokeWidth={2}
                  dot={false}
                  name="Heart Rate (BPM)"
                />
                <Line
                  yAxisId="right"
                  type="natural"
                  dataKey="temp"
                  stroke="var(--color-chart-2)"
                  strokeWidth={2}
                  dot={false}
                  name="Temperature (°C)"
                />
              </LineChart>
            </ChartContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
