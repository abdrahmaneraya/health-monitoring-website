"use client";
import { Heart, Loader2, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";
import { useEffect, useState } from "react";
import { getTrendUI } from "@/lib/utils";

export default function LatestHeartRateCard() {
  const [isFetching, setIsFetching] = useState(true);
  const [heartRate, setHeartRate] = useState<number>(0);
  const [trend, setTrend] = useState<
    "normal" | "low" | "critical" | "elevated" | "no-data"
  >("no-data");

  // Get Heart Rate from API
  const getHeartRate = async () => {
    setIsFetching(true);
    const response = await fetch("/api/getLatestHeartRate", {
      method: "GET",
    });

    const data: {
      status: string;
      heartRate: number;
      trend: "normal" | "low" | "elevated" | "critical" | "no-data";
    } = await response.json();

    if (!data) {
      setHeartRate(0);
      setTrend("no-data");
      setIsFetching(false);
      return;
    }
    if (data.status === "no data") {
      setHeartRate(0);
      setTrend("no-data");
      setIsFetching(false);
      return;
    }
    setHeartRate(data.heartRate);
    setTrend(data.trend);
    setIsFetching(false);
  };

  useEffect(() => {
    getHeartRate();
  }, []);

  const { Icon, color, label } = getTrendUI(trend);
  return (
    <Card className="border-2">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardDescription className="text-sm font-medium">
            Heart Rate
          </CardDescription>
          <div className="bg-accent/10 rounded-full p-2">
            <Heart className="text-accent h-4 w-4" />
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
            <p className="text-3xl font-bold">{heartRate ?? 0}</p>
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
