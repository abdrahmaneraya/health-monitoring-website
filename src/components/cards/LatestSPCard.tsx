"use client";
import { Droplet, Loader2, Thermometer, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader } from "../ui/card";
import { getTrendUI } from "@/lib/utils";

export default function LatestSPCard() {
  const [isFetching, setIsFetching] = useState(true);
  const [sp, setSP] = useState<number>(0);
  const [trend, setTrend] = useState<
    "optimal" | "low" | "critical" | "no-data"
  >("no-data");

  // Get Heart Rate from API
  const getSP = async () => {
    setIsFetching(true);
    const response = await fetch("/api/getLatestSP", {
      method: "GET",
    });

    const data: {
      status: string;
      sp: number;
      trend: "optimal" | "low" | "critical" | "no-data";
    } = await response.json();

    if (!data) {
      setSP(0);
      setTrend("no-data");
      setIsFetching(false);
      return;
    }
    if (data.status === "no data") {
      setSP(0);
      setTrend("no-data");
      setIsFetching(false);
      return;
    }
    setSP(data.sp);
    setTrend(data.trend);
    setIsFetching(false);
  };

  useEffect(() => {
    getSP();
  }, []);

  const { Icon, color, label } = getTrendUI(trend);
  return (
    <Card className="border-2">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardDescription className="text-sm font-medium">
            SpO2
          </CardDescription>
          <div className="bg-primary/10 rounded-full p-2">
            <Droplet className="text-primary h-4 w-4" />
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
            <p className="text-3xl font-bold">{sp}%</p>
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
