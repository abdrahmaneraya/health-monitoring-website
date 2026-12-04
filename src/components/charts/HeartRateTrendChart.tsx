"use client";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { HeartRateData } from "@/types/types";
import { Loader2, Minus, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

type TrendType = "upward" | "downward" | "neutral";

export default function HeartRateTrendChart() {
  const [isFetchingHRT, setIsFetchingHRT] = useState(true);
  const [heartRateData, setHeartRateData] = useState<HeartRateData[]>([]);
  const [heartRateNoData, setHeartRateNoData] = useState<boolean>(false);
  const [trend, setTrend] = useState<TrendType>("neutral");

  // get heart rate trend
  const getHeartRateTrend = async () => {
    setIsFetchingHRT(true);
    const response = await fetch("/api/getHeartRateTrend", {
      method: "GET",
    });

    const data: {
      status: string;
      message: string;
      heartRateData: HeartRateData[];
      trend: TrendType;
    } = await response.json();

    if (data.status === "not enough data") {
      setHeartRateData([]);
      setHeartRateNoData(true);
      setTrend("neutral");
      setIsFetchingHRT(false);
      return;
    }
    setHeartRateData(data.heartRateData);
    setHeartRateNoData(false);
    setTrend(data.trend);
    setIsFetchingHRT(false);
  };

  useEffect(() => {
    getHeartRateTrend();
  }, []);

  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "var(--chart-1)",
    },
  } satisfies ChartConfig;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Heart Rate Trends</CardTitle>
        <CardDescription>
          Your heart rate over the last 24 hours
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isFetchingHRT ? (
          <div className="flex h-[300px] w-full items-center justify-center">
            <Loader2 className="text-primary h-8 w-8 animate-spin" />
          </div>
        ) : heartRateNoData ? (
          <div className="flex h-[300px] w-full items-center justify-center">
            <p>No enough data for the graph</p>
          </div>
        ) : (
          <div className="h-[300px]">
            <ChartContainer config={chartConfig}>
              <LineChart
                accessibilityLayer
                data={heartRateData}
                margin={{
                  left: 12,
                  right: 12,
                  bottom: 50,
                }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="time"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Line
                  type="linear"
                  dataKey="heartRate"
                  strokeWidth={2}
                  stroke="var(--color-chart-1)"
                  dot={false}
                  name="Heart Rate (BPM)"
                />
              </LineChart>
            </ChartContainer>
          </div>
        )}
      </CardContent>
      <CardFooter className="mt-5 flex-col items-start gap-2 text-sm">
        {!heartRateNoData && !isFetchingHRT && (
          <>
            {trend === "upward" && (
              <>
                <div className="flex items-center gap-2 leading-none font-medium text-red-500">
                  Heart rate trending upward
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div className="text-muted-foreground leading-none">
                  Heart rate increased over the last 24 hours
                </div>
              </>
            )}

            {trend === "downward" && (
              <>
                <div className="flex items-center gap-2 leading-none font-medium text-green-500">
                  Heart rate trending downward
                  <TrendingDown className="h-4 w-4" />
                </div>
                <div className="text-muted-foreground leading-none">
                  Heart rate decreased over the last 24 hours
                </div>
              </>
            )}

            {trend === "neutral" && (
              <>
                <div className="flex items-center gap-2 leading-none font-medium text-gray-400">
                  Heart rate stable
                  <Minus className="h-4 w-4" />
                </div>
                <div className="text-muted-foreground leading-none">
                  No significant change in the last 24 hours
                </div>
              </>
            )}
          </>
        )}
      </CardFooter>
    </Card>
  );
}
