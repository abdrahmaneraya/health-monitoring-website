import { db } from "@/server/db";
import { getServerSession } from "@fullauth/next/helpers";

function calculateTrend(values: number[]) {
  if (values.length < 2) return "neutral";

  const segmentSize = Math.max(1, Math.floor(values.length * 0.3));

  const firstSegment = values.slice(0, segmentSize);
  const lastSegment = values.slice(-segmentSize);

  const average = (arr: number[]) =>
    arr.reduce((sum, v) => sum + v, 0) / arr.length;

  const firstAvg = average(firstSegment);
  const lastAvg = average(lastSegment);

  const difference = lastAvg - firstAvg;

  const THRESHOLD = 4; // ignore small natural fluctuations (±4 BPM)

  if (difference > THRESHOLD) return "upward";
  if (difference < -THRESHOLD) return "downward";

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
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const data = await db.session.findMany({
      where: {
        userId: session.user.id,
        createdAt: {
          gte: twentyFourHoursAgo,
        },
      },
      orderBy: { createdAt: "asc" },
      select: { heartRate: true, createdAt: true },
    });

    if (!data) {
      return Response.json({
        status: "not enough data",
        message: "not enough data",
        heartRateData: [],
      });
    }

    const heartRateData = data.map((hrt) => {
      const date = new Date(hrt.createdAt);

      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");

      return {
        heartRate: hrt.heartRate,
        time: `${hours}:${minutes}`,
      };
    });

    if (data.length < 4) {
      return Response.json({
        status: "not enough data",
        message: "not enough data",
        heartRateData: heartRateData,
        trend: "neutral",
      });
    }

    const heartRateValues = data
      .map((d) => d.heartRate)
      .filter((v): v is number => v != null);

    const trend = calculateTrend(heartRateValues);

    return Response.json({
      status: "enough data",
      message: "enough data",
      heartRateData: heartRateData ?? null,
      trend: trend,
    });
  } catch (error) {
    console.log("Error getting heart rate trend: ", error);
    return Response.json({
      ok: false,
      message: "There was an error getting heart rate trend.",
      error,
    });
  }
}
