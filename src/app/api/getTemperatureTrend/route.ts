import { db } from "@/server/db";
import { getServerSession } from "@fullauth/next/helpers";

function calculateTempTrend(values: number[]) {
  if (values.length < 2) return "neutral";

  const segmentSize = Math.floor(values.length * 0.3); // 30% of data

  const firstSegment = values.slice(0, segmentSize);
  const lastSegment = values.slice(-segmentSize);

  const avg = (arr: number[]) =>
    arr.reduce((sum, v) => sum + v, 0) / arr.length;

  const firstAvg = avg(firstSegment);
  const lastAvg = avg(lastSegment);

  const difference = lastAvg - firstAvg;

  const THRESHOLD = 0.15; // smaller threshold since we're averaging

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
      select: { temperature: true, createdAt: true },
    });

    if (!data) {
      return Response.json({
        status: "not enough data",
        message: "not enough data",
        tempData: [],
        trend: "neutral",
      });
    }

    const tempData = data.map((temp) => {
      const date = new Date(temp.createdAt);

      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");

      return {
        temp: temp.temperature,
        time: `${hours}:${minutes}`,
      };
    });

    if (data.length < 4) {
      return Response.json({
        status: "not enough data",
        message: "not enough data",
        tempData: [],
      });
    }

    const tempValues = data
      .map((d) => d.temperature)
      .filter((v): v is number => v != null);

    const trend = calculateTempTrend(tempValues);

    return Response.json({
      status: "enough data",
      message: "enough data",
      tempData: tempData ?? null,
      trend,
    });
  } catch (error) {
    console.log("Error getting temperature trend: ", error);
    return Response.json({
      ok: false,
      message: "There was an error getting temperature trend.",
      error,
    });
  }
}
