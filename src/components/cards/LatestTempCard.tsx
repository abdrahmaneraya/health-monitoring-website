"use client";
import { Loader2, Thermometer, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";
import { getTrendUI } from "@/lib/utils";

export default function LatestTempCard() {
  const [isFetching, setIsFetching] = useState(true);
  const [temp, setTemp] = useState<number>(0);
  const [trend, setTrend] = useState<
    "critical-low" | "low" | "normal" | "elevated" | "critical-high" | "no-data"
  >("no-data");

  // Get Heart Rate from API
  const getTemp = async () => {
    setIsFetching(true);
    const response = await fetch("/api/getLatestTemperature", {
      method: "GET",
    });

    const data: {
      status: string;
      temperature: number;
      trend:
        | "critical-low"
        | "low"
        | "normal"
        | "elevated"
        | "critical-high"
        | "no-data";
    } = await response.json();

    if (!data) {
      setTemp(0);
      setTrend("no-data");
      setIsFetching(false);
      return;
    }
    if (data.status === "no data") {
      setTemp(0);
      setTrend("no-data");
      setIsFetching(false);
      return;
    }
    setTemp(data.temperature);
    setTrend(data.trend);
    setIsFetching(false);
  };

  useEffect(() => {
    getTemp();
  }, []);

  const { Icon, color, label } = getTrendUI(trend);
  return (
    <Card className="border-2">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardDescription className="text-sm font-medium">
            Temperature
          </CardDescription>
          <div className="bg-secondary/10 rounded-full p-2">
            <Thermometer className="text-secondary h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {isFetching ? (
          <div className="flex h-full w-full items-center justify-center">
            <Loader2 className="text-primary h-8 w-8 animate-spin" />
          </div>
        ) : (
          <div className="flex h-full flex-col gap-1">
            <p className="text-3xl font-bold">{temp} °C</p>
            <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
              <Icon className={`h-3 w-3 ${color}`} />
              <span>{label}</span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
