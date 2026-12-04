"use client";

import AddVitalsModal from "@/components/AddVitalsModal";
import LatestHeartRateCard from "@/components/cards/LatestHeartRateCard";
import LatestSleepCard from "@/components/cards/LatestSleepCard ";
import LatestSPCard from "@/components/cards/LatestSPCard";
import LatestTempCard from "@/components/cards/LatestTempCard";
import AllVitalsWeeklyChart from "@/components/charts/AllVitalsWeeklyChart";
import HeartRateTrendChart from "@/components/charts/HeartRateTrendChart";
import TempTrendChart from "@/components/charts/TempTrendChart";

export default function DashboardPage() {
  return (
    <div className="bg-muted/30 flex min-h-screen flex-col">
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="mb-2 text-3xl font-bold tracking-tight md:text-4xl">
                Health Dashboard
              </h1>
              <p className="text-muted-foreground">
                Monitor your vital signs and track your health metrics
              </p>
            </div>
            <AddVitalsModal />
          </div>

          {/* Current Stats Grid */}
          <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            <LatestHeartRateCard />
            <LatestTempCard />
            <LatestSPCard />
            <LatestSleepCard />
          </div>

          {/* Charts Grid */}
          <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Heart Rate Chart */}
            <HeartRateTrendChart />

            {/* Temperature Chart */}
            <TempTrendChart />
          </div>

          {/* Weekly Overview */}
          <AllVitalsWeeklyChart />
        </div>
      </main>
    </div>
  );
}
