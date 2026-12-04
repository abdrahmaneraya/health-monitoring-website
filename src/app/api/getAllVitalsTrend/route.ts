import { db } from "@/server/db";
import { getServerSession } from "@fullauth/next/helpers";

function calculateTrend(
  values: number[],
  threshold: number,
): "upward" | "downward" | "neutral" {
  if (values.length < 6) return "neutral";

  const segmentSize = Math.max(1, Math.floor(values.length * 0.3));

  const firstSegment = values.slice(0, segmentSize);
  const lastSegment = values.slice(-segmentSize);

  const avg = (arr: number[]) =>
    arr.reduce((sum, v) => sum + v, 0) / arr.length;

  const firstAvg = avg(firstSegment);
  const lastAvg = avg(lastSegment);

  const difference = lastAvg - firstAvg;

  if (difference > threshold) return "upward";
  if (difference < -threshold) return "downward";

  return "neutral";
}

export async function GET(request: Request) {
  const session = await getServerSession(process.env.FULLAUTH_SECRET!);

  try {
    if (!session?.user) {
      return Response.json({
        ok: false,
        message: "User is not logged in.",
      });
    }

    // 🔹 Last 7 days
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const data = await db.session.findMany({
      where: {
        userId: session.user.id,
        createdAt: { gte: sevenDaysAgo },
      },
      orderBy: { createdAt: "asc" },
      select: {
        heartRate: true,
        temperature: true,
        sleep: true,
        spO2: true,
        createdAt: true,
      },
    });

    if (!data || data.length < 6) {
      return Response.json({
        status: "not enough data",
        message: "not enough data",
        heartRate: { data: [], trend: "neutral" },
        temperature: { data: [], trend: "neutral" },
        sleep: { data: [], trend: "neutral" },
        spO2: { data: [], trend: "neutral" },
      });
    }

    // 🔹 Group by weekday
    const grouped: Record<
      string,
      { heartRates: number[]; temperatures: number[] }
    > = {};

    data.forEach((entry) => {
      const date = new Date(entry.createdAt);

      const day = date.toLocaleDateString("en-US", {
        weekday: "short",
      });

      if (!grouped[day]) {
        grouped[day] = { heartRates: [], temperatures: [] };
      }

      if (entry.heartRate != null) {
        grouped[day].heartRates.push(entry.heartRate ?? 0);
      }

      if (entry.temperature != null) {
        grouped[day].temperatures.push(entry.temperature ?? 0);
      }
    });

    const avg = (arr: number[]) =>
      arr.length === 0
        ? null
        : Number((arr.reduce((sum, v) => sum + v, 0) / arr.length).toFixed(1));

    const result = Object.keys(grouped).map((day) => ({
      day,
      heartRate: avg(grouped[day]!.heartRates),
      temp: avg(grouped[day]!.temperatures),
    }));

    // const heartRateTrend = calculateTrend(heartRateValues, 4); // 4 BPM threshold
    // const temperatureTrend = calculateTrend(temperatureValues, 0.15); // 0.15°C threshold
    // const sleepTrend = calculateTrend(sleepValues, 0.15); // 0.15°C threshold
    // const spO2Trend = calculateTrend(spO2Values, 0.15); // 0.15°C threshold

    return Response.json({
      status: "ok",
      message: "weekly data",
      data: result,
    });
  } catch (error) {
    console.log("Error getting weekly trends:", error);
    return Response.json({
      ok: false,
      message: "There was an error getting weekly trends.",
    });
  }
}
