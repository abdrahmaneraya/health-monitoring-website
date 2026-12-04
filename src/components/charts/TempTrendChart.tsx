"use client";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { TemperatureData } from "@/types/types";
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

export default function TempTrendChart() {
  const [isFetchingTempT, setIsFetchingTempT] = useState(true);

  const [temperatureData, setTemperatureData] = useState<TemperatureData[]>([]);
  const [temperatureNoData, setTemperatureNoData] = useState<boolean>(false);
  const [trend, setTrend] = useState<TrendType>("neutral");

  // get  temperature trend
  const getTemperatureTrend = async () => {
    setIsFetchingTempT(true);
    const response = await fetch("/api/getTemperatureTrend", {
      method: "GET",
    });

    const data: {
      status: string;
      message: string;
      tempData: TemperatureData[];
      trend: TrendType;
    } = await response.json();

    if (data.status === "not enough data") {
      setTemperatureData([]);
      setTemperatureNoData(true);
      setTrend("neutral");
      setIsFetchingTempT(false);
      return;
    }
    setTemperatureData(data.tempData);
    setTemperatureNoData(false);
    setTrend(data.trend);
    setIsFetchingTempT(false);
  };

  useEffect(() => {
    getTemperatureTrend();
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
        <CardTitle>Temperature Trends</CardTitle>
        <CardDescription>
          Your body temperature over the last 24 hours
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isFetchingTempT ? (
          <div className="flex h-[300px] w-full items-center justify-center">
            <Loader2 className="text-primary h-8 w-8 animate-spin" />
          </div>
        ) : temperatureNoData ? (
          <div className="flex h-[300px] w-full items-center justify-center">
            <p>No enough data for the graph</p>
          </div>
        ) : (
          <div className="h-[300px]">
            <ChartContainer config={chartConfig}>
              <LineChart
                accessibilityLayer
                data={temperatureData}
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
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={[20, 45]}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Line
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
      <CardFooter className="mt-5 flex-col items-start gap-2 text-sm">
        {!temperatureNoData && !isFetchingTempT && (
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
