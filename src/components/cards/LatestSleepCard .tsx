"use client";
import {
  Bed,
  Droplet,
  LayoutDashboard,
  Loader2,
  Thermometer,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";
import { getTrendUI } from "@/lib/utils";

export default function LatestSleepCard() {
  const [isFetching, setIsFetching] = useState<boolean>(true);
  const [sleep, setSleep] = useState<number>(0);
  const [trend, setTrend] = useState<
    "optimal" | "slightly-low" | "poor" | "critical" | "no-data"
  >("no-data");

  // Get Heart Rate from API
  const getSleep = async () => {
    setIsFetching(true);
    const response = await fetch("/api/getLatetSleep", {
      method: "GET",
    });

    const data: {
      status: string;
      sleep: number;
      trend: "optimal" | "slightly-low" | "poor" | "critical" | "no-data";
    } = await response.json();

    if (!data) {
      setSleep(0);
      setIsFetching(false);
      return;
    }
    if (data.status === "no data") {
      setSleep(0);
      setIsFetching(false);
      return;
    }
    setSleep(data.sleep);
    setTrend(data.trend);
    setIsFetching(false);
  };

  useEffect(() => {
    getSleep();
  }, []);

  const { Icon, color, label } = getTrendUI(trend);

  return (
    <Card className="border-2">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardDescription className="text-sm font-medium">
            Sleep
          </CardDescription>
          <div className="bg-accent/10 rounded-full p-2">
            <Bed className="text-accent h-4 w-4" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div>
          {isFetching ? (
            <div className="flex h-full w-full items-center justify-center">
              <Loader2 className="text-primary h-8 w-8 animate-spin" />
            </div>
          ) : (
            <div className="flex h-full flex-col gap-1">
              <p className="text-3xl font-bold">{sleep}h</p>
              <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
                <Icon className={`h-3 w-3 ${color}`} />
                <span>{label}</span>
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
